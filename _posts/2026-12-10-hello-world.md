---
layout: post
title: Hello, world
published: false
---

This is a plain text post. I write it in Markdown, and Jekyll turns it into HTML.

Some `inline code`, and a block:

```go
package main

import "fmt"

func main() {
	fmt.Println("hello, world")
}
```

> Simplicity is prerequisite for reliability. -- Edsger W. Dijkstra

## Embed a standalone page

Below is a full HTML page from the `lab/` folder, inside an `<iframe>`.
The page has its own CSS and JS, so it cannot break this site.

<iframe src="/lab/lissajous.html" width="600" height="400" loading="lazy" title="Lissajous figure"></iframe>

[Open it full screen](/lab/lissajous.html).
