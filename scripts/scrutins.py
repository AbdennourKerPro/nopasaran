"""python3 scripts/scrutins.py /tmp/np16.zip /tmp/np17.zip > src/data/scrutins.json
Archives de l'Assemblée nationale, pour chaque législature N :
https://data.assemblee-nationale.fr/static/openData/repository/N/loi/scrutins/Scrutins.json.zip
"""
import json
import sys
import zipfile

# Dans l'ordre RN, droite parlementaire, groupe présidentiel
groups = {
    16: ('PO800520', 'PO800508', 'PO800538'),
    17: ('PO845401', 'PO845425', 'PO845407'),
}
selection = {
    16: [1780, 3139, 3141, 3143, 3144, 3183, 3193, 3203, 3212, 3213, 3623],
    17: [218, 697, 738, 1308, 1601, 2880, 2958, 3260, 6318, 7405],
}


def counts(row):
    return [int(row[k]) for k in ('pour', 'contre', 'abstentions')]


results = {}
for leg, path in zip(selection, sys.argv[1:], strict=True):
    with zipfile.ZipFile(path) as archive:
        for num in selection[leg]:
            vote = json.loads(archive.read(f'json/VTANR5L{leg}V{num}.json'))['scrutin']
            rows = {g['organeRef']: counts(g['vote']['decompteVoix'])
                    for g in vote['ventilationVotes']['organe']['groupes']['groupe']}
            total = counts(vote['syntheseVote']['decompte'])
            assert total == list(map(sum, zip(*rows.values())))
            results[f'v{leg}_{num}'] = dict(leg=leg, num=num, date=vote['dateScrutin'],
                                           result=vote['sort']['code'], text=vote['titre'],
                                           rows=[rows[k] for k in groups[leg]] + [total])
print(json.dumps(results, ensure_ascii=False, indent=2))
