# CLAUDE.md

## 施策の親イシューとプロジェクト

- 新しい施策（機能・リリース・実験など、数日以上かかるまとまり）を始めるときは、先に親イシューを1つ作る。`PBI` ラベルを付け、全体のプロジェクトに入れる。
  `gh issue create --label PBI --project "個人開発で飯を食えるようになるまでの道のりログ" --title "<施策の名前>" --body "<ねらいと今の状態>"`
- 細かいイシューは親イシューの子イシューにする。プロジェクトには親イシューだけを載せ、細かいイシューや PR は載せない。
- PR の本文には親イシューの番号を書く（例: `親: #123`）。親イシューを閉じる PR だけ `Closes #123` と書く。
- 親イシューをプロジェクトに入れたら、プロジェクトの Product を「🌐 屋号サイト」にする（Kanban のアプリ別の段に並ぶ）。
- 状態が変わったら、プロジェクトの Status（Ready / In Progress / Ready For Release / Measure / Parked / Done）を直す。
- プロジェクト: https://github.com/users/SOKu-ma/projects/4
