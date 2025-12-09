import { BreadcrumbNav } from "@/components/breadcrumb-nav";
import { companyInfo } from "@/lib/data";

export default function PolitiqueConfidentialitePage() {
  return (
    <div className="py-8">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <BreadcrumbNav items={[{ label: "Politique de confidentialité" }]} />

        <h1 className="font-playfair text-3xl font-bold text-foreground sm:text-4xl mb-8">
          Politique de Confidentialité
        </h1>

        <div className="prose prose-slate max-w-none">
          <p className="text-muted-foreground mb-8 text-lg">
            La protection de vos données personnelles est une priorité pour {companyInfo.legalName}. Cette politique de confidentialité vous informe sur la manière dont nous collectons, utilisons et protégeons vos informations personnelles conformément au Règlement Général sur la Protection des Données (RGPD).
          </p>

          <section className="mb-8">
            <h2 className="font-playfair text-2xl font-semibold mb-4">
              1. Responsable du traitement
            </h2>
            <p className="text-muted-foreground mb-4">
              Le responsable du traitement des données personnelles est :
            </p>
            <ul className="text-muted-foreground space-y-2">
              <li><strong>Société :</strong> {companyInfo.legalName}</li>
              <li><strong>Adresse :</strong> {companyInfo.address}, {companyInfo.postalCode} {companyInfo.city}</li>
              <li><strong>Email :</strong> {companyInfo.email}</li>
              <li><strong>Téléphone :</strong> {companyInfo.phone}</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="font-playfair text-2xl font-semibold mb-4">
              2. Données collectées
            </h2>
            <p className="text-muted-foreground mb-4">
              Nous collectons les données suivantes :
            </p>
            <h3 className="font-semibold text-lg mb-2">2.1 Données d'identification</h3>
            <ul className="list-disc list-inside text-muted-foreground mb-4 space-y-1">
              <li>Nom et prénom</li>
              <li>Adresse email</li>
              <li>Adresse postale</li>
              <li>Numéro de téléphone</li>
            </ul>
            <h3 className="font-semibold text-lg mb-2">2.2 Données de commande</h3>
            <ul className="list-disc list-inside text-muted-foreground mb-4 space-y-1">
              <li>Historique des commandes</li>
              <li>Adresses de livraison et facturation</li>
              <li>Préférences de livraison</li>
            </ul>
            <h3 className="font-semibold text-lg mb-2">2.3 Données de navigation</h3>
            <ul className="list-disc list-inside text-muted-foreground space-y-1">
              <li>Adresse IP</li>
              <li>Type de navigateur</li>
              <li>Pages visitées</li>
              <li>Cookies et traceurs</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="font-playfair text-2xl font-semibold mb-4">
              3. Finalités du traitement
            </h2>
            <p className="text-muted-foreground mb-4">
              Vos données sont collectées pour les finalités suivantes :
            </p>
            <ul className="list-disc list-inside text-muted-foreground space-y-2">
              <li><strong>Gestion des commandes :</strong> traitement, livraison, facturation et service après-vente</li>
              <li><strong>Gestion de la relation client :</strong> réponse à vos demandes, support client</li>
              <li><strong>Communication commerciale :</strong> newsletters, offres promotionnelles (avec votre consentement)</li>
              <li><strong>Amélioration des services :</strong> analyse des comportements de navigation, statistiques</li>
              <li><strong>Sécurité :</strong> prévention de la fraude, protection du site</li>
              <li><strong>Obligations légales :</strong> conservation des factures, réponse aux autorités</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="font-playfair text-2xl font-semibold mb-4">
              4. Base légale du traitement
            </h2>
            <p className="text-muted-foreground mb-4">
              Le traitement de vos données repose sur les bases légales suivantes :
            </p>
            <ul className="list-disc list-inside text-muted-foreground space-y-2">
              <li><strong>Exécution du contrat :</strong> traitement nécessaire à l'exécution de votre commande</li>
              <li><strong>Consentement :</strong> pour l'envoi de communications commerciales</li>
              <li><strong>Intérêt légitime :</strong> amélioration de nos services, prévention de la fraude</li>
              <li><strong>Obligation légale :</strong> conservation des documents comptables</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="font-playfair text-2xl font-semibold mb-4">
              5. Destinataires des données
            </h2>
            <p className="text-muted-foreground mb-4">
              Vos données peuvent être transmises aux destinataires suivants :
            </p>
            <ul className="list-disc list-inside text-muted-foreground space-y-2">
              <li><strong>Services internes :</strong> service client, logistique, comptabilité</li>
              <li><strong>Prestataires de paiement :</strong> pour le traitement sécurisé des transactions</li>
              <li><strong>Transporteurs :</strong> pour la livraison de vos commandes</li>
              <li><strong>Prestataires techniques :</strong> hébergement, maintenance du site</li>
              <li><strong>Autorités compétentes :</strong> sur réquisition judiciaire</li>
            </ul>
            <p className="text-muted-foreground mt-4">
              Nous ne vendons jamais vos données personnelles à des tiers.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="font-playfair text-2xl font-semibold mb-4">
              6. Durée de conservation
            </h2>
            <p className="text-muted-foreground mb-4">
              Vos données sont conservées pendant les durées suivantes :
            </p>
            <ul className="list-disc list-inside text-muted-foreground space-y-2">
              <li><strong>Données clients actifs :</strong> pendant toute la durée de la relation commerciale</li>
              <li><strong>Données clients inactifs :</strong> 3 ans après le dernier contact</li>
              <li><strong>Données de commande :</strong> 10 ans (obligations comptables)</li>
              <li><strong>Données de navigation :</strong> 13 mois maximum</li>
              <li><strong>Consentement newsletter :</strong> jusqu'au retrait du consentement</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="font-playfair text-2xl font-semibold mb-4">
              7. Vos droits
            </h2>
            <p className="text-muted-foreground mb-4">
              Conformément au RGPD, vous disposez des droits suivants :
            </p>
            <ul className="list-disc list-inside text-muted-foreground space-y-2">
              <li><strong>Droit d'accès :</strong> obtenir une copie de vos données personnelles</li>
              <li><strong>Droit de rectification :</strong> corriger des données inexactes ou incomplètes</li>
              <li><strong>Droit à l'effacement :</strong> demander la suppression de vos données</li>
              <li><strong>Droit à la limitation :</strong> limiter le traitement de vos données</li>
              <li><strong>Droit à la portabilité :</strong> recevoir vos données dans un format structuré</li>
              <li><strong>Droit d'opposition :</strong> vous opposer au traitement de vos données</li>
              <li><strong>Droit de retrait du consentement :</strong> retirer votre consentement à tout moment</li>
            </ul>
            <p className="text-muted-foreground mt-4">
              Pour exercer ces droits, contactez-nous à : {companyInfo.email}
            </p>
            <p className="text-muted-foreground mt-2">
              Vous avez également le droit d'introduire une réclamation auprès de la CNIL : www.cnil.fr
            </p>
          </section>

          <section className="mb-8">
            <h2 className="font-playfair text-2xl font-semibold mb-4">
              8. Cookies
            </h2>
            <p className="text-muted-foreground mb-4">
              Notre site utilise des cookies pour :
            </p>
            <h3 className="font-semibold text-lg mb-2">8.1 Cookies essentiels</h3>
            <p className="text-muted-foreground mb-4">
              Nécessaires au fonctionnement du site (panier, session utilisateur). Ces cookies ne requièrent pas votre consentement.
            </p>
            <h3 className="font-semibold text-lg mb-2">8.2 Cookies analytiques</h3>
            <p className="text-muted-foreground mb-4">
              Permettent d'analyser l'utilisation du site et d'améliorer nos services. Soumis à votre consentement.
            </p>
            <h3 className="font-semibold text-lg mb-2">8.3 Cookies marketing</h3>
            <p className="text-muted-foreground mb-4">
              Utilisés pour personnaliser les publicités. Soumis à votre consentement.
            </p>
            <p className="text-muted-foreground">
              Vous pouvez gérer vos préférences de cookies via les paramètres de votre navigateur ou notre bandeau de consentement.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="font-playfair text-2xl font-semibold mb-4">
              9. Sécurité des données
            </h2>
            <p className="text-muted-foreground mb-4">
              Nous mettons en œuvre les mesures techniques et organisationnelles appropriées pour protéger vos données :
            </p>
            <ul className="list-disc list-inside text-muted-foreground space-y-2">
              <li>Chiffrement SSL/TLS des communications</li>
              <li>Accès restreint aux données personnelles</li>
              <li>Sauvegardes régulières</li>
              <li>Surveillance des accès</li>
              <li>Formation du personnel</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="font-playfair text-2xl font-semibold mb-4">
              10. Transferts internationaux
            </h2>
            <p className="text-muted-foreground">
              Vos données sont principalement traitées au sein de l'Union Européenne. En cas de transfert vers des pays tiers, nous veillons à ce que des garanties appropriées soient mises en place (clauses contractuelles types, décision d'adéquation).
            </p>
          </section>

          <section>
            <h2 className="font-playfair text-2xl font-semibold mb-4">
              11. Modification de la politique
            </h2>
            <p className="text-muted-foreground mb-4">
              Nous nous réservons le droit de modifier cette politique de confidentialité à tout moment. Toute modification sera publiée sur cette page avec la date de mise à jour.
            </p>
            <p className="text-muted-foreground">
              Nous vous encourageons à consulter régulièrement cette page pour rester informé de nos pratiques en matière de protection des données.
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
