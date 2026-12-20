---
title: 広告なしの手書きメモ
slug: tegaki-memo
repo: tegaki-memo
summary: スマホで開いて、すぐ指で描けるメモです。広告もログインもなし。写真やスクショに書き込んで、PNGで保存できます。
description: スマホですぐ描けて、写真にも書き込める手書きメモ
category: browser-tool
tags: [手書きメモ, スマホ, 写真, スクリーンショット, 画像への書き込み, PNG]
status: public
draft: false
featured: false
isFork: false
createdYear: 2026
links:
  github: https://github.com/HSBL-ko-gyo/tegaki-memo
  app: https://hsbl-ko-gyo.github.io/tegaki-memo/
thumbnail: /images/projects/tegaki-memo.png
seoTitle: 広告なしの手書きメモで写真やスクショに書き込む | ハシビロ工業 GitHub
seoDescription: スマホのブラウザで開いてすぐ描ける、広告なしの手書きメモ。ログイン不要で、写真やスクリーンショットに丸や矢印を描いてPNGで保存できます。画像は端末内で処理します。
searchIntents: [スマホ 手書きメモ 広告なし, 写真に手書きで書き込む, スクショに丸を付ける]
repoCreatedAt: "2026-12-20T19:36:41Z"
repoUpdatedAt: "2026-12-20T19:39:16Z"
repoPushedAt: "2026-12-20T19:39:12Z"
primaryLanguage: JavaScript
topics: []
sourceEvidence:
  - https://github.com/HSBL-ko-gyo/tegaki-memo
  - https://github.com/HSBL-ko-gyo/tegaki-memo/blob/main/README.md
  - https://hsbl-ko-gyo.github.io/tegaki-memo/
---

## スクショに丸を付けたい時

「右上のボタンの下にあるやつ」と文章で説明するより、スクショに丸を付けて送った方が早い時があります。画面上部の「画像を取り込む」でスクショを開き、ペンの色と太さを選んで丸を描きます。写真に寸法を書き込むのも同じです。

## 待ち合わせの地図を描く

白紙から描く時は、スマホで開いてそのまま指で描けます。ペンやマウスも使えます。駅から喫茶店までの道順を赤い矢印で描いて、待ち合わせの時間も入れてみました。

<a href="/images/projects/tegaki-memo-mobile.png" style="display: block; max-width: 340px; margin: 1.5rem auto;">
  <img src="/images/projects/tegaki-memo-mobile.png" alt="駅から喫茶店までの地図と「15:00」を描いたスマホ画面。上に描画ツール、下にペンの太さを調整するスライダーがあります。" width="780" height="1640" loading="lazy" style="display: block; width: 100%; height: auto; border: 2px solid var(--ink); box-shadow: var(--shadow);">
</a>

## ページを閉じる前に

白紙から描いたメモは、使っているブラウザに下書きが残ります。取り込んだ画像とその上に描いた線は、ページを読み込み直すと消えます。残しておきたい時は、先に「PNGを保存」を押してください。

画像の処理は端末内で済むので、サーバーには送りません。ソースコードはMITライセンスで公開しています。
