import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import Seo from "@/components/Seo";
import { services, blogPosts } from "@/data/mock";
import { servicePages, serviceSlugs, buildServiceSchemas } from "@/data/servicePages";

export default function ServiceDetailPage({ slug }) {
  const service = services.find((s) => s.slug === slug);
  const page = servicePages[slug];
  const posts = page.relatedPosts
    .map((postSlug) => blogPosts.find((p) => p.slug === postSlug))
    .filter(Boolean);
  const otherServices = services.filter((s) => s.slug !== slug);

  return (
    <>
      <Seo
        title={page.metaTitle}
        description={page.metaDescription}
        path={`/services/${slug}`}
        keywords={[`${service.title.toLowerCase()} in Thrissur`, `${service.title.toLowerCase()} Kerala`]}
        schema={buildServiceSchemas(service, page)}
      />

      <section className="relative flex min-h-[22rem] items-center overflow-hidden">
        <img
          src={service.image}
          alt={`${service.title} by Design Draft in Thrissur`}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-[#4C1D0D]/75" />
        <div className="relative mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-4 text-sm text-orange-100">
            <Link href="/" className="hover:text-white">Home</Link>
            <span className="mx-2">/</span>
            <Link href="/services" className="hover:text-white">Services</Link>
            <span className="mx-2">/</span>
            <span className="text-white">{service.title}</span>
          </nav>
          <div className="inline-block rounded-full bg-orange-500/90 px-4 py-1.5 text-sm font-semibold text-white">
            {page.eyebrow}
          </div>
          <h1 className="mt-4 max-w-3xl text-4xl font-bold leading-tight text-white md:text-5xl">{page.h1}</h1>
        </div>
      </section>

      <section className="bg-white py-16 md:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-3">
            <div className="space-y-5 lg:col-span-2">
              {page.intro.map((para) => (
                <p key={para} className="text-lg leading-relaxed text-gray-700">{para}</p>
              ))}

              <h2 className="pt-6 text-2xl font-bold text-gray-900 md:text-3xl">What's included</h2>
              <ul className="grid gap-3 sm:grid-cols-2">
                {page.whatYouGet.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-gray-700">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-orange-500" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <h2 className="pt-6 text-2xl font-bold text-gray-900 md:text-3xl">How it works</h2>
              <ol className="space-y-3">
                {page.process.map((step, i) => (
                  <li key={step} className="flex gap-3 text-gray-700">
                    <span className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full bg-orange-100 text-sm font-bold text-orange-700">
                      {i + 1}
                    </span>
                    <span className="pt-0.5">{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            <aside className="space-y-6">
              <div className="rounded-lg border border-gray-200 p-6">
                <h2 className="text-xl font-bold text-gray-900">A good fit for</h2>
                <ul className="mt-4 space-y-3 text-gray-700">
                  {page.goodFor.map((item) => (
                    <li key={item} className="flex gap-3">
                      <span className="mt-2 h-2 w-2 flex-shrink-0 rounded-full bg-blue-900" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-lg bg-orange-50 p-6">
                <h2 className="text-xl font-bold text-gray-900">Talk to our team</h2>
                <p className="mt-2 text-gray-700">
                  Free first consultation for projects in Thrissur, Irinjalakuda, Chalakudy and Kodungallur.
                </p>
                <div className="mt-4 flex flex-col gap-3">
                  <Link
                    href="/contact"
                    className="inline-flex items-center justify-center rounded-md bg-orange-500 px-5 py-3 font-semibold text-white hover:bg-orange-600"
                  >
                    Get a free quote <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                  <a
                    href="tel:+917736885666"
                    className="rounded-md border border-gray-300 bg-white px-5 py-3 text-center font-semibold text-gray-900 hover:bg-gray-50"
                  >
                    Call +91 77368 85666
                  </a>
                </div>
                <Link href={page.localPage.path} className="mt-4 block text-sm font-semibold text-orange-600 hover:underline">
                  {page.localPage.name} →
                </Link>
              </div>
            </aside>
          </div>

          <div className="mt-16 border-t border-gray-200 pt-10">
            <h2 className="text-2xl font-bold text-gray-900 md:text-3xl">Frequently asked questions</h2>
            <div className="mt-6 space-y-4">
              {page.faqs.map((faq) => (
                <details key={faq.question} className="rounded-lg border border-gray-200 p-4">
                  <summary className="cursor-pointer font-semibold text-gray-900">{faq.question}</summary>
                  <p className="mt-3 leading-relaxed text-gray-700">{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>

          {posts.length > 0 && (
            <div className="mt-16 border-t border-gray-200 pt-10">
              <h2 className="text-2xl font-bold text-gray-900 md:text-3xl">Guides for your project</h2>
              <div className="mt-6 grid gap-4 md:grid-cols-2">
                {posts.map((post) => (
                  <Link
                    key={post.slug}
                    href={`/blog/${post.slug}`}
                    className="group rounded-lg border border-gray-200 p-5 hover:border-orange-300 hover:bg-orange-50/40"
                  >
                    <div className="text-sm font-semibold text-orange-500">{post.category}</div>
                    <div className="mt-1 font-bold text-gray-900 group-hover:text-orange-600">{post.title}</div>
                    <p className="mt-2 line-clamp-2 text-sm text-gray-600">{post.excerpt}</p>
                  </Link>
                ))}
              </div>
            </div>
          )}

          <div className="mt-16 border-t border-gray-200 pt-10">
            <h2 className="text-2xl font-bold text-gray-900 md:text-3xl">Other services</h2>
            <div className="mt-6 flex flex-wrap gap-3">
              {otherServices.map((s) => (
                <Link
                  key={s.slug}
                  href={`/services/${s.slug}`}
                  className="rounded-md border border-gray-300 px-4 py-2 text-gray-900 hover:bg-gray-50"
                >
                  {s.title}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export async function getStaticPaths() {
  return { paths: serviceSlugs.map((slug) => ({ params: { slug } })), fallback: false };
}

export async function getStaticProps({ params }) {
  return { props: { slug: params.slug } };
}
