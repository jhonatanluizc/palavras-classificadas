"""Gera js/data/sentences.bosque.js com frases brasileiras do corpus UD Portuguese-Bosque.

Fonte: https://github.com/UniversalDependencies/UD_Portuguese-Bosque (CC BY-SA 4.0)
Usa somente a fonte CETENFolha, descarta tokens marcados como erro ortográfico e atualiza grafias antigas mapeadas.
Uso: python tools/build_corpus.py [quantidade]
"""
import json
import random
import sys
import urllib.request
from pathlib import Path

BASE = "https://raw.githubusercontent.com/UniversalDependencies/UD_Portuguese-Bosque/master/"
SPLITS = ["pt_bosque-ud-train.conllu", "pt_bosque-ud-dev.conllu", "pt_bosque-ud-test.conllu"]
OUT = Path(__file__).resolve().parent.parent / "js" / "data" / "sentences.bosque.js"

MIN_TOKENS, MAX_TOKENS = 5, 32
DEFAULT_COUNT = 2000
MODERN_SPELLINGS = {
    "idéia": "ideia",
    "idéias": "ideias",
    "assembléia": "assembleia",
    "assembléias": "assembleias",
    "apóia": "apoia",
    "apóiam": "apoiam",
    "apóie": "apoie",
    "apóiem": "apoiem",
    "apóio": "apoio",
    "vôo": "voo",
    "vôos": "voos",
    "pára": "para",
    "pára-quedas": "paraquedas",
    "heróico": "heroico",
    "heróica": "heroica",
    "heróicos": "heroicos",
    "heróicas": "heroicas",
    "enjôo": "enjoo",
    "enjôos": "enjoos",
}


def normalize_form(form):
    normalized = MODERN_SPELLINGS.get(form.lower())
    if normalized is None:
        return form
    if form.isupper():
        return normalized.upper()
    if form[0].isupper():
        return normalized[0].upper() + normalized[1:]
    return normalized


def parse_feats(raw):
    if raw == "_":
        return {}
    return dict(p.split("=", 1) for p in raw.split("|"))


def classify(upos, feats):
    """Devolve (classe 1-10, nota) ou (None, None) se não houver correspondência."""
    pron_type = feats.get("PronType", "")
    if upos in ("NOUN", "PROPN"):
        return 1, "Substantivo próprio." if upos == "PROPN" else "Substantivo comum."
    if upos == "ADJ":
        if feats.get("NumType") == "Ord":
            return 4, "Numeral ordinal."
        return 2, "Adjetivo."
    if upos == "DET":
        if pron_type == "Art":
            kind = "definido" if feats.get("Definite") == "Def" else "indefinido"
            return 3, f"Artigo {kind}."
        names = {"Dem": "demonstrativo", "Ind": "indefinido", "Tot": "indefinido",
                 "Neg": "indefinido", "Int": "interrogativo", "Rel": "relativo", "Prs": "possessivo"}
        return 5, f"Pronome {names.get(pron_type, 'adjetivo')}."
    if upos == "NUM":
        return 4, "Numeral cardinal."
    if upos == "PRON":
        names = {"Prs": "pessoal", "Dem": "demonstrativo", "Ind": "indefinido", "Tot": "indefinido",
                 "Neg": "indefinido", "Int": "interrogativo", "Rel": "relativo", "Rcp": "recíproco"}
        return 5, f"Pronome {names.get(pron_type, '')}".strip() + "."
    if upos in ("VERB", "AUX"):
        form = feats.get("VerbForm")
        if form == "Inf":
            return 6, "Verbo no infinitivo."
        if form == "Ger":
            return 6, "Verbo no gerúndio."
        if form == "Part":
            return 6, "Verbo no particípio."
        return 6, "Verbo auxiliar." if upos == "AUX" else "Verbo."
    if upos == "ADV":
        return 7, "Advérbio."
    if upos == "ADP":
        return 8, "Preposição."
    if upos == "CCONJ":
        return 9, "Conjunção coordenativa."
    if upos == "SCONJ":
        return 9, "Conjunção subordinativa."
    if upos == "INTJ":
        return 10, "Interjeição."
    return None, None


def read_sentences(text):
    for block in text.split("\n\n"):
        lines = block.splitlines()
        source = next(
            (line.split("=", 1)[1].strip() for line in lines if line.startswith("# source =")),
            "",
        )
        rows = [line for line in lines if line and not line.startswith("#")]
        if rows:
            yield source, [row.split("\t") for row in rows]


def token_entry(cols):
    _idx, form, lemma, upos, _x, feats = cols[:6]
    form = normalize_form(form)
    feats = parse_feats(feats)
    if feats.get("Typo") == "Yes":
        return None
    if upos == "X" or form == "_":
        return None
    if upos == "SCONJ" and lemma == "de":
        upos = "ADP"  # no Bosque, "de" antes de infinitivo vem como SCONJ
    if upos in ("PUNCT", "SYM"):
        return [form, 0, ""]
    c, note = classify(upos, feats)
    return [form, c, note] if c else None


def split_contraction(surface, parts):
    """'do' = de + o  ->  'd' + 'o' (o segundo token é colado ao primeiro)."""
    if len(parts) != 2 or "-" in surface:
        return None
    tail = parts[1][0]
    if len(surface) <= len(tail) or surface.lower()[-len(tail):] != tail.lower():
        return None
    first = [surface[:-len(tail)], parts[0][1], parts[0][2]]
    second = [surface[-len(tail):], parts[1][1], parts[1][2], 1]
    return [first, second]


def convert(rows):
    tokens = []
    pending = None  # (superfície, último índice, partes)
    for cols in rows:
        idx = cols[0]
        if "-" in idx:
            pending = (cols[1], int(idx.split("-")[1]), [])
            continue
        entry = token_entry(cols)
        if entry is None:
            return None
        if pending is None:
            tokens.append(entry)
            continue
        pending[2].append(entry)
        if int(idx) == pending[1]:
            pieces = split_contraction(pending[0], pending[2])
            if pieces is None:
                return None
            tokens.extend(pieces)
            pending = None
    fixed_locutions = {
        ("à", "primeira", "vista"): (
            (8, "Preposição."),
            (4, "Numeral ordinal."),
            (1, "Substantivo comum."),
        ),
        ("à", "medida", "que"): (
            (8, "Preposição."),
            (1, "Substantivo comum."),
            (9, "Conjunção subordinativa."),
        ),
    }
    for index in range(len(tokens) - 2):
        phrase = tuple(token[0].casefold() for token in tokens[index:index + 3])
        corrections = fixed_locutions.get(phrase)
        if corrections:
            for token, (class_id, note) in zip(tokens[index:index + 3], corrections):
                token[1:3] = [class_id, note]
    words = [t for t in tokens if t[1]]
    if not MIN_TOKENS <= len(words) <= MAX_TOKENS:
        return None
    if tokens[0][1] == 0 or any(t[0] in ('"', "--", "(", ")", "-", "/") for t in tokens):
        return None
    if tokens[-1][0] not in (".", "!", "?"):
        return None
    return tokens

def main():
    count = int(sys.argv[1]) if len(sys.argv) > 1 else DEFAULT_COUNT
    pool = []
    for name in SPLITS:
        print("Baixando", name)
        text = urllib.request.urlopen(BASE + name).read().decode("utf-8")
        for source, rows in read_sentences(text):
            if not source.startswith("CETENFolha"):
                continue
            tokens = convert(rows)
            if tokens:
                pool.append(tokens)
    if len(pool) < count:
        raise SystemExit(f"Apenas {len(pool)} frases brasileiras elegíveis; foram solicitadas {count}.")
    random.Random(42).shuffle(pool)
    chosen = pool[:count]
    OUT.parent.mkdir(parents=True, exist_ok=True)
    body = ",\n".join(json.dumps(s, ensure_ascii=False, separators=(",", ":")) for s in chosen)
    OUT.write_text(
        "// Gerado por tools/build_corpus.py a partir da fonte brasileira CETENFolha do UD Portuguese-Bosque (CC BY-SA 4.0).\n"
        "// Tokens marcados como erro ortográfico foram excluídos; grafias antigas mapeadas foram atualizadas.\n"
        "// Formato do token: [palavra, classe (0 = pontuação), nota, colado (1 = sem espaço antes)]\n"
        "window.App = window.App || {};\n"
        "App.bosqueSentences = [\n" + body + "\n];\n",
        encoding="utf-8",
    )
    print(f"{len(chosen)} frases (de {len(pool)} elegíveis) -> {OUT}")


if __name__ == "__main__":
    main()
