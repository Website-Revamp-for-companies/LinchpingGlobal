import {productsContent} from '../../content/products';
import {Button, ConsultationCta, PageHero} from './ContentPrimitives';
import {ProductPoster} from './SimqoShowcase';

/** Products index: /products/ */
export function ProductsContent() {
  const {hero, items} = productsContent;
  return <main className="lp-page lp-products">
    <PageHero page="products" eyebrow={hero.eyebrow} title={hero.title} intro={<p>{hero.intro}</p>}/>

    <section id="content" className="lp-product__section lp-products__list" aria-label="Products">
      {items.map(p => <article key={p.id} className="lp-glass lp-products__card" data-reveal="">
        <a className="lp-products__visual" href={p.route} aria-label={`${p.name}: ${p.expansion}`}>
          <ProductPoster poster={p.poster} sizes="(max-width: 1024px) 92vw, 640px"/>
        </a>
        <div className="lp-products__text">
          <span className="lp-products__badge">Proprietary product</span>
          <h2>{p.name}</h2>
          <p className="lp-products__expansion">{p.expansion}</p>
          <p>{p.summary}</p>
          <p className="lp-products__tagline">{p.tagline}</p>
          <div className="lp-buttons">
            <Button href={p.route}>Explore {p.name}</Button>
            <Button href={p.demo.href} variant="ghost">{p.demo.cta}</Button>
          </div>
        </div>
      </article>)}
    </section>

    <ConsultationCta/>
  </main>;
}
