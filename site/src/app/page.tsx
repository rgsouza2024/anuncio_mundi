import Image from "next/image";
import { CommonAreasGallery } from "@/components/common-areas-gallery";
import { Gallery } from "@/components/gallery";
import { Header } from "@/components/header";
import { WhatsAppFloat } from "@/components/whatsapp-float";
import { property, whatsappUrl } from "@/data/property";

const contactsWithHref = property.contacts.map((contact) => ({
  ...contact,
  href: whatsappUrl(contact.phoneNormalized),
}));

export default function Home() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Apartment",
    name: property.name,
    description: property.description,
    url: property.siteUrl,
    floorSize: { "@type": "QuantitativeValue", value: property.areaValue, unitCode: "MTK" },
    numberOfBedrooms: property.suiteCount,
    address: {
      "@type": "PostalAddress",
      streetAddress: property.address.street,
      addressLocality: property.address.city,
      addressRegion: property.address.state,
      addressCountry: property.address.country,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
      />
      <Header />

      <main id="top">
        <section className="hero" id="visao-geral" aria-labelledby="hero-title">
          <Image
            className="hero-image"
            src="/images/social/hero-varanda-vista.webp"
            alt="Varanda gourmet do apartamento com vista para o Setor Marista"
            fill
            preload
            fetchPriority="high"
            sizes="100vw"
          />
          <div className="hero-overlay" />
          <div className="hero-rail" aria-hidden="true">
            <span>{property.address.city}</span>
            <span>16°41′S · 49°15′W</span>
          </div>
          <div className="hero-content shell">
            <p className="eyebrow">{property.location.replace(", ", " · ")}</p>
            <h1 id="hero-title">
              Mundi Consciente
              <span>Square</span>
            </h1>
            <p className="hero-statement">{property.position}. {property.orientation}.<br />Vista livre para a praça.</p>
            <div className="hero-bottom">
              <div className="hero-price">
                <span>Modalidade</span>
                <strong>{property.dealModality}</strong>
              </div>
              <div className="hero-actions">
                <a className="button button-gold" href="#contato">
                  Agendar uma visita <span aria-hidden="true">↓</span>
                </a>
                <a className="text-link" href="#imovel">Conhecer o imóvel <span aria-hidden="true">↓</span></a>
              </div>
            </div>
          </div>
          <div className="hero-facts">
            {[property.area, property.suites, property.parking, property.floor].map((fact) => (
              <span key={fact}>{fact}</span>
            ))}
          </div>
        </section>

        <section className="immutable-section section-dark" aria-labelledby="immutable-title">
          <div className="shell">
            <div className="section-heading split-heading">
              <p className="kicker">A essência</p>
              <h2 id="immutable-title">Há atributos que<br />uma reforma não cria.</h2>
              <p>Antes do mobiliário, da marcenaria e dos acabamentos, existem escolhas que definem a experiência de morar.</p>
            </div>
            <div className="highlight-grid">
              {property.highlights.map((highlight) => (
                <article key={highlight.number}>
                  <span>{highlight.number}</span>
                  <h3>{highlight.title}</h3>
                  <p>{highlight.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="property-section section-ivory" id="imovel" aria-labelledby="property-title">
          <div className="shell property-intro">
            <div>
              <p className="kicker">O imóvel</p>
              <h2 id="property-title">Uma planta pensada para a vida acontecer por inteiro.</h2>
            </div>
            <div className="body-copy">
              <p>Os {property.area} privativos organizam {property.suites} plenas e uma área social contínua. A cozinha se conecta à varanda gourmet, enquanto a planta vazada favorece circulação de ar e luz natural.</p>
              <p>A churrasqueira a carvão, a marcenaria sob medida e os ambientes integrados criam uma casa funcional no cotidiano e generosa ao receber.</p>
            </div>
          </div>
          <div className="property-visual shell-wide">
            <div className="property-image-wrap">
              <Image src="/images/social/sala-varanda.webp" alt="Sala integrada à varanda gourmet" fill sizes="(max-width: 900px) 100vw, 70vw" />
              <span className="image-caption">Sala · Varanda gourmet · Vista</span>
            </div>
            <aside className="property-specs" aria-label="Ficha técnica do imóvel">
              <p>Ficha técnica</p>
              <dl>
                <div><dt>Área privativa</dt><dd>{property.area}</dd></div>
                <div><dt>Configuração</dt><dd>{property.suites}</dd></div>
                <div><dt>Posição</dt><dd>{property.position}</dd></div>
                <div><dt>Orientação</dt><dd>{property.orientation}</dd></div>
                <div><dt>Garagem</dt><dd>{property.parking}</dd></div>
                <div><dt>Andar</dt><dd>{property.floor}</dd></div>
              </dl>
            </aside>
          </div>
        </section>

        <section className="gallery-section section-dark" id="galeria" aria-labelledby="gallery-title">
          <div className="shell section-heading gallery-heading">
            <div>
              <p className="kicker">Galeria</p>
              <h2 id="gallery-title">Um percurso pelos ambientes.</h2>
            </div>
            <p>Fotografias reais do apartamento. Selecione uma imagem para navegar pela galeria completa.</p>
          </div>
          <div className="shell-wide">
            <Gallery images={property.gallery} />
          </div>
        </section>

        <section className="craft-section section-ivory" aria-labelledby="craft-title">
          <div className="shell craft-grid">
            <div className="craft-copy">
              <p className="kicker">Interiores & áudio</p>
              <h2 id="craft-title">Detalhes que revelam cuidado.</h2>
              <p>A área social recebeu marcenaria planejada, sistema de áudio integrado com receiver Denon e caixas JBL embutidas, além de tratamento acústico no forro.</p>
              <ul className="detail-list">
                <li>Lavabo em ônix translúcido com LED</li>
                <li>Climatização Samsung e Carrier</li>
                <li>Fechadura digital e câmeras internas</li>
                <li>Soluções de armazenamento sob medida</li>
              </ul>
            </div>
            <div className="craft-images">
              <div className="craft-image-main">
                <Image src="/images/banheiros/lavabo-onix.webp" alt="Lavabo com cuba iluminada em ônix" fill sizes="(max-width: 800px) 75vw, 35vw" />
              </div>
              <div className="craft-image-secondary">
                <Image src="/images/social/sala-estar.webp" alt="Sala com marcenaria e espaço para sistema de áudio" fill sizes="(max-width: 800px) 60vw, 28vw" />
              </div>
            </div>
          </div>
        </section>

        <section className="turnkey-section" aria-labelledby="turnkey-title">
          <Image src="/images/cozinha/varanda-gourmet-integrada.webp" alt="Varanda gourmet mobiliada e integrada" fill sizes="100vw" />
          <div className="turnkey-overlay" />
          <div className="shell turnkey-content">
            <p className="kicker">Porteira fechada</p>
            <h2 id="turnkey-title">Chegar.<br />Abrir a porta.<br />Morar.</h2>
            <div className="turnkey-panel">
              <p>A negociação contempla os itens apresentados nas fotografias, conforme inventário a ser formalizado entre as partes.</p>
              <ul>
                {property.inventory.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </div>
          </div>
        </section>

        <section className="parking-section section-dark" aria-labelledby="parking-title">
          <div className="shell parking-grid">
            <div>
              <p className="kicker">Garagem & escaninho</p>
              <h2 id="parking-title">A praticidade também mora nos detalhes.</h2>
            </div>
            <div className="parking-facts">
              <article><strong>01 + 02</strong><span>Uma vaga independente e duas em gaveta</span></article>
              <article><strong>Próximo</strong><span>Vagas localizadas nas proximidades dos elevadores</span></article>
              <article><strong>Privativo</strong><span>Escaninho com prateleiras e suporte de teto para bicicleta</span></article>
            </div>
          </div>
          <figure className="shell parking-visual">
            <Image
              src="/images/apoio/garagem-tres-vagas-escaninho.webp"
              alt="Conjunto das três vagas de garagem com o escaninho privativo ao fundo"
              width={1294}
              height={1216}
              sizes="(max-width: 800px) calc(100vw - 32px), 980px"
            />
            <figcaption>
              <span>Registro real</span>
              <p>As {property.parking} e o escaninho privativo, localizados próximos aos elevadores.</p>
            </figcaption>
          </figure>
        </section>

        <section className="amenities-section section-ivory" id="condominio" aria-labelledby="amenities-title">
          <div className="shell section-heading split-heading">
            <p className="kicker">Condomínio</p>
            <h2 id="amenities-title">Lazer completo,<br />recentemente renovado.</h2>
            <p>Estrutura ampla para bem-estar, convivência e serviços cotidianos, distribuída entre o térreo, mezanino e rooftop.</p>
          </div>
          <CommonAreasGallery images={property.commonAreas} />
          <div className="shell amenity-grid">
            {property.amenities.map((amenity, index) => (
              <div key={amenity}><span>{String(index + 1).padStart(2, "0")}</span><p>{amenity}</p></div>
            ))}
          </div>
          <div className="shell condominium-note">
            <p>Rateio referente à reforma informado como quitado pelo proprietário.</p>
            <strong>{property.condominium}</strong>
          </div>
        </section>

        <section className="location-section section-dark" id="localizacao" aria-labelledby="location-title">
          <div className="location-image">
            <Image src="/images/vista/vista-praca.webp" alt="Vista do apartamento para a praça e o entorno do Setor Marista" fill sizes="(max-width: 900px) 100vw, 50vw" />
          </div>
          <div className="location-copy">
            <p className="kicker">Localização</p>
            <h2 id="location-title">No encontro entre Marista, Bueno e Oeste.</h2>
            <p>Na {property.address.street}, ao lado do Complexo Órion e do Hospital Israelita Albert Einstein, em frente ao Colégio Protágoras e próximo ao Colégio Imaculada.</p>
            <ul>
              <li>Complexo Órion e serviços de saúde</li>
              <li>Escolas e conveniências a poucos minutos</li>
              <li>Acesso rápido à Av. Portugal, Av. Mutirão e Av. D</li>
            </ul>
            <a className="button button-outline" href={property.mapUrl} target="_blank" rel="noopener noreferrer">
              Abrir no Google Maps <span aria-hidden="true">↗</span>
            </a>
          </div>
        </section>

        <section className="contact-section section-gold" id="contato" aria-labelledby="contact-title">
          <div className="shell contact-grid">
            <div>
              <p className="kicker">Uma visita muda a perspectiva</p>
              <h2 id="contact-title">Conheça pessoalmente.</h2>
            </div>
            <div className="contact-price">
              <span>Negociação</span>
              <strong>{property.dealModality}</strong>
              <p>Imóvel informado como quitado, escriturado e registrado.</p>
            </div>
            <div className="contact-actions" aria-label="Contatos pelo WhatsApp">
              {contactsWithHref.map((contact) => (
                <a
                  key={contact.id}
                  className="contact-action"
                  href={contact.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>{contact.label} · WhatsApp</span>
                  <strong>{contact.phone}</strong>
                  <i aria-hidden="true">↗</i>
                </a>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="shell footer-top">
          <div className="brand footer-brand"><span>Mundi Consciente</span><strong>Square</strong></div>
          <p>{property.address.district}<br />{property.address.city} · {property.address.stateName}</p>
          <a href="#top">Voltar ao topo ↑</a>
        </div>
        <div className="shell footer-bottom">
          <p>Informações, valores, disponibilidade e itens incluídos na negociação estão sujeitos a confirmação. A modalidade porteira fechada será formalizada por inventário contratual.</p>
          <span>© {new Date().getFullYear()} {property.name}</span>
        </div>
      </footer>

      <WhatsAppFloat contacts={contactsWithHref} />
    </>
  );
}
