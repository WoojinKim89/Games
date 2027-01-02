"""src/ + vendor/ -> dist/ (open dist/index.html). Needs esbuild: npm i -g esbuild, or set ESBUILD=path.
The big binaries are not in git (dist/assets already has them): vision_wasm_internal.wasm is from npm
@mediapipe/tasks-vision@0.10.21, the .task models from storage.googleapis.com/mediapipe-models."""
import base64, os, shutil, subprocess, pathlib
D = pathlib.Path(__file__).parent; O = D / 'dist'; A = O / 'assets'; A.mkdir(parents=True, exist_ok=True)
v = D / 'vendor'
subprocess.run([os.environ.get('ESBUILD', 'esbuild'), str(D / 'src/main.js'), '--bundle', '--format=iife', '--target=safari16,chrome110', '--log-level=warning', '--legal-comments=eof',
  f'--alias:three={v}/three.module.min.js', f'--alias:rounded={v}/RoundedBoxGeometry.js', f'--alias:vision={v}/vision_bundle.mjs', f'--outfile={O}/app.js'], check=True)
shutil.copy(D / 'src/index.html', O / 'index.html'); shutil.copy(v / 'vision_wasm_internal.js', A / 'vision_loader.js')
for name, f in {'vision_wasm': 'vision_wasm_internal.wasm', 'hand_model': 'hand_landmarker.task', 'face_model': 'face_landmarker.task'}.items():
    if (v / f).exists(): (A / f'{name}.js').write_text(f'(window.__ASSETS||={{}}).{name}="{base64.b64encode((v / f).read_bytes()).decode()}";\n')
for f in sorted(O.rglob('*')):
    if f.is_file(): print(f.relative_to(O), f.stat().st_size)
