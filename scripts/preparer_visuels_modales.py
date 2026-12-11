#!/usr/bin/env python3
"""Prepare reviewed CI screenshots offline; never publish or push."""
import argparse
import hashlib
import io
import json
from pathlib import Path
import zipfile
from PIL import Image

SOURCES = {
    'avant': {'sha': 'c0718f304221db53975537880cec970bc6a8fbad', 'run': 48415942794, 'artifact': 16340412240, 'zip_sha256': 'e6bf069b00c5d59643e27e58e87042f35d06575e07c1234bbfaa96870f7c701b'},
    'apres': {'sha': '0929082b65a1957e610edd835e2aba2825944c76', 'run': 48586438996, 'artifact': 16426340644, 'zip_sha256': '4806eaefc7cb48c2ca96b266916d4ca7656fb920f70dad4636cdacd02aa5840a'},
}
# Only equivalent fixture states qualify for before/after. Other states are after-only.
SCENES = {
    'selection-reinscription': ('bulkReinscriptionModal', True),
    'confirmation-transfert': ('transfertConfirmationModal', True),
    'selection-classe': ('classeSelectorModal', False),
    'doublons': ('duplicateModal', False),
    'export-etudiants': ('exportModal', False),
    'reinscription-diagnostic': ('bulk-diagnostic', False),
    'creation-formulaire': ('creation-formulaire', False),
    'creation-classe': ('creation-formulaire-classe', False),
    'creation-doublon': ('creation-doublon', False),
    'nationalite-recherche': ('nationalite-search', False),
}

def sha256(data):
    return hashlib.sha256(data).hexdigest()

def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--avant', type=Path, required=True)
    parser.add_argument('--apres', type=Path, required=True)
    parser.add_argument('--output', type=Path, required=True)
    args = parser.parse_args()
    args.output.mkdir(parents=True, exist_ok=True)
    manifest = {'source': 'CI — donnees de demonstration', 'publication': 'non autorisee par ce script',
                'base_sha': 'f7e78b79e5e9ba1425369aa1c35bdf6d27887a38',
                'identical_base_tree': 'b4e08519754813ec000fab5909033c3c1dd26cc6',
                'sources': SOURCES, 'entries': []}
    for stage, source in SOURCES.items():
        data = getattr(args, stage).read_bytes()
        if sha256(data) != source['zip_sha256']:
            raise ValueError(f'Archive {stage}: SHA256 different')
        with zipfile.ZipFile(io.BytesIO(data)) as archive:
            report = json.loads(archive.read('report.json'))
            if {r['width'] for r in report} != {320, 390, 768, 1440} or any(r.get('error') or (stage == 'apres' and not r.get('creationComplete')) for r in report):
                raise ValueError(f'Recette {stage} incomplete')
            for name, (scene, comparable) in SCENES.items():
                if stage == 'avant' and not comparable:
                    continue
                for width, height, device in [(390, 844, 'telephone'), (1440, 1000, 'bureau')]:
                    original = f'{width}-{scene}.png'
                    raw = archive.read(original)
                    with Image.open(io.BytesIO(raw)) as image:
                        if image.size != (width, height):
                            raise ValueError(f'Dimensions inattendues: {original}')
                        # Preserve the full actual viewport, including the context of each dialog.
                        dest = args.output / f'{name}-{device}-{stage}-ci-{source["sha"][:7]}.webp'
                        image.convert('RGB').save(dest, 'WEBP', quality=82, method=6)
                    encoded = dest.read_bytes()
                    if len(encoded) > 200_000:
                        raise ValueError(f'Budget WebP depasse: {dest.name}')
                    manifest['entries'].append({'file': dest.name, 'png': original, 'stage': stage,
                        'equivalent_state_pair': comparable, 'viewport': [width, height], 'device_scale_factor': 1,
                        'sha': source['sha'], 'run': source['run'], 'artifact': source['artifact'],
                        'source_sha256': sha256(raw), 'sha256': sha256(encoded), 'bytes': len(encoded)})
    (args.output / 'manifest.json').write_text(json.dumps(manifest, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
    print(f'{len(manifest["entries"])} WebP prepares ; revue visuelle et validation tenant avant publication.')

if __name__ == '__main__':
    main()
