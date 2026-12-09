#!/usr/bin/env python3
"""Regenerates sitemap.xml from existing pages. Run: python3 tools/build-sitemap.py"""
import os, glob

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BASE = "https://jatin-kurrey.github.io/python.io/"

urls = [("", "1.0"), ("course.html", "0.9"), ("dashboard.html", "0.8"),
        ("quizzes.html", "0.8"), ("certificate.html", "0.7")]
for cid in ["python", "webdev", "java", "cpp", "sql"]:
    for f in sorted(glob.glob(os.path.join(ROOT, "lessons", cid, "day*.html"))):
        urls.append(("lessons/%s/%s" % (cid, os.path.basename(f)), "0.6"))

with open(os.path.join(ROOT, "sitemap.xml"), "w", encoding="utf-8") as w:
    w.write('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n')
    for path, pri in urls:
        w.write('  <url><loc>%s%s</loc><priority>%s</priority></url>\n' % (BASE, path, pri))
    w.write('</urlset>\n')
print("sitemap.xml — %d URLs" % len(urls))
