import { siteBasePath } from "../../util/basePath"
import { i18n } from "../../i18n"
import { DiruMark } from "../DiruLogo"
import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "../types"

const NotFound: QuartzComponent = ({ cfg, ctx }: QuartzComponentProps) => {
  const url = new URL(`https://${cfg.baseUrl ?? "example.com"}`)
  // always ends with a slash: baseUrl's path is "/diru" on the live site
  const baseDir = `${(ctx.argv.serve ? siteBasePath(ctx.argv) : url.pathname).replace(/\/$/, "")}/`

  return (
    <article class="popover-hint not-found">
      <DiruMark href={baseDir} />
      <h1 class="not-found-code">404</h1>
      {/* a missing page has no language to go by, so it says it in both, English first */}
      <section class="not-found-block" lang="en">
        <p class="not-found-msg">{i18n("en-US").pages.error.notFound}</p>
        <p class="not-found-hint">
          It may have been renamed or moved. Try the home page and look for it there.
        </p>
        <a class="not-found-home primary" href={baseDir}>
          {i18n("en-US").pages.error.home}
        </a>
      </section>
      <section class="not-found-block" lang="vi">
        <p class="not-found-msg">{i18n("vi-VN").pages.error.notFound}</p>
        <p class="not-found-hint">
          Có thể mình đã đổi tên hoặc dời nó đi. Bạn thử về trang chủ rồi tìm lại nhé.
        </p>
        <a class="not-found-home" href={`${baseDir}vi/`}>
          {i18n("vi-VN").pages.error.home}
        </a>
      </section>
      <script
        dangerouslySetInnerHTML={{
          __html: `
          (function () {
            var article = document.currentScript.parentElement;
            var basePath = document.body.dataset.basepath || "";
            if (basePath.endsWith("/")) {
              basePath = basePath.slice(0, -1);
            }
            var pathname = window.location.pathname;
            if (basePath && pathname.startsWith(basePath)) {
              pathname = pathname.slice(basePath.length);
            }
            if (pathname.startsWith("/")) {
              pathname = pathname.slice(1);
            }
            if (pathname === "vi" || pathname.startsWith("vi/")) {
              document.documentElement.lang = "vi";
              article.classList.add("only-vi");
            }
          })();
          `,
        }}
      />
      <script
        dangerouslySetInnerHTML={{
          __html: `
          if (typeof fetchData !== "undefined") {
            fetchData.then(function(index) {
              var basePath = document.body.dataset.basepath || "";
              if (basePath.length > 1 && basePath.endsWith("/")) {
                basePath = basePath.slice(0, -1);
              }
              var pathname = window.location.pathname;
              var hasBasePrefix = basePath.length > 1 && pathname.startsWith(basePath);
              if (hasBasePrefix) {
                pathname = pathname.slice(basePath.length);
              }
              if (pathname.startsWith("/")) {
                pathname = pathname.slice(1);
              }
              if (pathname.endsWith("/")) {
                pathname = pathname.slice(0, -1);
              }
              if (pathname.endsWith(".html")) {
                pathname = pathname.slice(0, -5);
              }
              if (pathname.endsWith("/index")) {
                pathname = pathname.slice(0, -6);
              }
              var lowered = pathname.toLowerCase();
              if (lowered !== pathname && index[lowered] != null) {
                var prefix = hasBasePrefix ? basePath : "";
                var target = prefix + (prefix.endsWith("/") ? "" : "/") + lowered;
                window.location.replace(target);
              }
            });
          }
          `,
        }}
      />
    </article>
  )
}

export default (() => NotFound) satisfies QuartzComponentConstructor
