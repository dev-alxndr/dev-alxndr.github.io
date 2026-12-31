#!/usr/bin/env ruby
#
# Check for changed posts
# 커밋 메시지에 [skip lastmod]가 있으면 글의 수정일로 치지 않는다.

Jekyll::Hooks.register :posts, :post_init do |post|

  commit_num = `git rev-list --count --fixed-strings --invert-grep --grep="[skip lastmod]" HEAD "#{ post.path }"`

  if commit_num.to_i > 1
    lastmod_date = `git log -1 --fixed-strings --invert-grep --grep="[skip lastmod]" --pretty="%ad" --date=iso "#{ post.path }"`
    post.data['last_modified_at'] = lastmod_date
  end

end
