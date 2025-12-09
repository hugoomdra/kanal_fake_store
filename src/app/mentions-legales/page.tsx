import { BreadcrumbNav } from "@/components/breadcrumb-nav";
import { companyInfo } from "@/lib/data";

export default function MentionsLegalesPage() {
  return (
    <div className="py-8">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <BreadcrumbNav items={[{ label: "Mentions légales" }]} />

        <h1 className="font-playfair text-3xl font-bold text-foreground sm:text-4xl mb-8">
          Mentions Légales
        </h1>

        <div className="prose prose-slate max-w-none">
          <section className="mb-8">
            <h2 className="font-playfair text-2xl font-semibold mb-4">
              1. Éditeur du site
            </h2>
            <p className="text-muted-foreground mb-4">
              Le site lamaisonduthefictif.fr est édité par :
            </p>
            <ul className="text-muted-foreground space-y-2">
              <li><strong>Raison sociale :</strong> {companyInfo.legalName}</li>
              <li><strong>Siège social :</strong> {companyInfo.address}, {companyInfo.postalCode} {companyInfo.city}, {companyInfo.country}</li>
              <li><strong>SIRET :</strong> {companyInfo.siret}</li>
              <li><strong>Capital social :</strong> 50 000 euros</li>
              <li><strong>RCS :</strong> Paris B 123 456 789</li>
              <li><strong>TVA intracommunautaire :</strong> FR 12 123456789</li>
              <li><strong>Téléphone :</strong> {companyInfo.phone}</li>
              <li><strong>Email :</strong> {companyInfo.email}</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="font-playfair text-2xl font-semibold mb-4">
              2. Directeur de la publication
            </h2>
            <p className="text-muted-foreground">
              Le directeur de la publication est Madame Claire Fontaine, en sa qualité de Gérante de la société {companyInfo.legalName}.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="font-playfair text-2xl font-semibold mb-4">
              3. Hébergement
            </h2>
            <p className="text-muted-foreground mb-4">
              Ce site est hébergé par :
            </p>
            <ul className="text-muted-foreground space-y-2">
              <li><strong>Vercel Inc.</strong></li>
              <li>440 N Barranca Ave #4133</li>
              <li>Covina, CA 91723, États-Unis</li>
              <li>https://vercel.com</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="font-playfair text-2xl font-semibold mb-4">
              4. Propriété intellectuelle
            </h2>
            <p className="text-muted-foreground mb-4">
              L'ensemble du contenu de ce site (textes, images, vidéos, logos, marques, etc.) est protégé par le droit d'auteur et le droit des marques. Toute reproduction, représentation, modification, publication, adaptation de tout ou partie des éléments du site, quel que soit le moyen ou le procédé utilisé, est interdite, sauf autorisation écrite préalable de {companyInfo.legalName}.
            </p>
            <p className="text-muted-foreground">
              Toute exploitation non autorisée du site ou de l'un quelconque des éléments qu'il contient sera considérée comme constitutive d'une contrefaçon et poursuivie conformément aux dispositions des articles L.335-2 et suivants du Code de Propriété Intellectuelle.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="font-playfair text-2xl font-semibold mb-4">
              5. Données personnelles
            </h2>
            <p className="text-muted-foreground mb-4">
              Conformément au Règlement Général sur la Protection des Données (RGPD) et à la loi Informatique et Libertés, vous disposez d'un droit d'accès, de rectification, d'effacement, de limitation, d'opposition et de portabilité de vos données personnelles.
            </p>
            <p className="text-muted-foreground mb-4">
              Pour exercer ces droits ou pour toute question relative au traitement de vos données, vous pouvez nous contacter :
            </p>
            <ul className="text-muted-foreground space-y-2">
              <li>Par email : {companyInfo.email}</li>
              <li>Par courrier : {companyInfo.legalName} - Protection des données, {companyInfo.address}, {companyInfo.postalCode} {companyInfo.city}</li>
            </ul>
            <p className="text-muted-foreground mt-4">
              Pour plus d'informations, consultez notre <a href="/politique-confidentialite" className="text-primary hover:underline">Politique de confidentialité</a>.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="font-playfair text-2xl font-semibold mb-4">
              6. Cookies
            </h2>
            <p className="text-muted-foreground mb-4">
              Ce site utilise des cookies pour améliorer l'expérience utilisateur. En navigant sur ce site, vous acceptez l'utilisation de cookies conformément à notre politique de cookies.
            </p>
            <p className="text-muted-foreground">
              Vous pouvez à tout moment modifier vos préférences en matière de cookies via les paramètres de votre navigateur.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="font-playfair text-2xl font-semibold mb-4">
              7. Limitation de responsabilité
            </h2>
            <p className="text-muted-foreground mb-4">
              {companyInfo.legalName} s'efforce d'assurer au mieux l'exactitude et la mise à jour des informations diffusées sur ce site. Toutefois, elle ne peut garantir l'exactitude, la précision ou l'exhaustivité des informations mises à disposition.
            </p>
            <p className="text-muted-foreground">
              En conséquence, {companyInfo.legalName} décline toute responsabilité pour les éventuelles imprécisions, inexactitudes ou omissions portant sur des informations disponibles sur ce site.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="font-playfair text-2xl font-semibold mb-4">
              8. Liens hypertextes
            </h2>
            <p className="text-muted-foreground">
              Ce site peut contenir des liens vers d'autres sites web. {companyInfo.legalName} n'exerce aucun contrôle sur ces sites et décline toute responsabilité quant à leur contenu.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="font-playfair text-2xl font-semibold mb-4">
              9. Droit applicable
            </h2>
            <p className="text-muted-foreground">
              Les présentes mentions légales sont régies par le droit français. En cas de litige, les tribunaux français seront seuls compétents.
            </p>
          </section>

          <section>
            <h2 className="font-playfair text-2xl font-semibold mb-4">
              10. Contact
            </h2>
            <p className="text-muted-foreground">
              Pour toute question concernant ces mentions légales, vous pouvez nous contacter à l'adresse suivante : {companyInfo.email}
            </p>
          </section>

          <p className="text-sm text-muted-foreground mt-8 pt-8 border-t">
            Dernière mise à jour : Janvier 2024
          </p>
        </div>
      </div>
    </div>
  );
}
