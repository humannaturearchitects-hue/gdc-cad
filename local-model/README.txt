Q12 端末内AIモデルの同梱置き場。
ここに tools/fetch-local-model.sh で取得したモデル
（Qwen2.5-0.5B-Instruct-q4f16_1-MLC / -q4f32_1-MLC と libs/*.wasm）を置くと、
アプリは Hugging Face へ接続せず、この同梱モデルから初回準備を行います。
モデルが無い配布では自動で Hugging Face に切り替わります。
