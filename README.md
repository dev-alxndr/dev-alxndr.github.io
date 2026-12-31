# dev-alxndr.github.io

배운 것과 생각을 적어두는 블로그. [Jekyll](https://jekyllrb.com)과 [Chirpy](https://github.com/cotes2020/jekyll-theme-chirpy) 테마를 쓴다.

## 글쓰기

`_posts/`에 `YYYY-MM-DD-제목.md`로 만든다. 파일 이름의 제목이 글 주소가 되므로, 올린 뒤에는 바꾸지 않는다.

```yaml
---
title: 제목
categories: [배운 것] # 배운 것 | 생각
tags: [mysql] # 소문자로 적는다
date: 2027-01-01 12:00 +0900
---
```

`main`에 푸시하면 GitHub Actions가 빌드해서 배포한다.
글 내용이 아니라 형식만 고친 커밋은 메시지에 `[skip lastmod]`를 넣으면 글의 수정일이 바뀌지 않는다.

## 로컬에서 보기

```shell
docker run --rm -it -p 4000:4000 -v "$PWD":/site -w /site ruby:3.4 \
  bash -c "git config --global --add safe.directory /site && bundle install && bundle exec jekyll s -H 0.0.0.0"
```
