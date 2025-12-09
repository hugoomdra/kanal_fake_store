import { BreadcrumbNav } from "@/components/breadcrumb-nav";
import { companyInfo } from "@/lib/data";

export default function CGVPage() {
  return (
    <div className="py-8">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <BreadcrumbNav items={[{ label: "Conditions Générales de Vente" }]} />

        <h1 className="font-playfair text-3xl font-bold text-foreground sm:text-4xl mb-8">
          Conditions Générales de Vente
        </h1>

        <div className="prose prose-slate max-w-none">
          <section className="mb-8">
            <h2 className="font-playfair text-2xl font-semibold mb-4">
              Article 1 - Objet et champ d'application
            </h2>
            <p className="text-muted-foreground mb-4">
              Les présentes Conditions Générales de Vente (CGV) régissent les ventes de produits effectuées par {companyInfo.legalName}, société au capital de 50 000 euros, immatriculée au RCS de Paris sous le numéro B 123 456 789, dont le siège social est situé au {companyInfo.address}, {companyInfo.postalCode} {companyInfo.city}.
            </p>
            <p className="text-muted-foreground mb-4">
              Ces CGV s'appliquent à toutes les commandes passées sur le site lamaisonduthefictif.fr par des consommateurs, c'est-à-dire des personnes physiques agissant à des fins qui n'entrent pas dans le cadre de leur activité commerciale, industrielle, artisanale, libérale ou agricole.
            </p>
            <p className="text-muted-foreground">
              Toute commande implique l'acceptation sans réserve des présentes CGV.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="font-playfair text-2xl font-semibold mb-4">
              Article 2 - Produits
            </h2>
            <h3 className="font-semibold text-lg mb-2">2.1 Caractéristiques des produits</h3>
            <p className="text-muted-foreground mb-4">
              Les produits proposés à la vente sont décrits et présentés avec la plus grande exactitude possible. Toutefois, des différences mineures peuvent exister entre les photographies présentées sur le site et les produits reçus, notamment en ce qui concerne les couleurs, qui peuvent varier selon les paramètres d'affichage de l'écran.
            </p>
            <h3 className="font-semibold text-lg mb-2">2.2 Disponibilité</h3>
            <p className="text-muted-foreground">
              Les produits sont proposés dans la limite des stocks disponibles. En cas d'indisponibilité d'un produit après passation de la commande, le client en sera informé dans les meilleurs délais et pourra choisir entre un remboursement ou un produit de substitution.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="font-playfair text-2xl font-semibold mb-4">
              Article 3 - Prix
            </h2>
            <p className="text-muted-foreground mb-4">
              Les prix sont indiqués en euros, toutes taxes comprises (TTC), hors frais de livraison. Les frais de livraison sont indiqués avant la validation finale de la commande.
            </p>
            <p className="text-muted-foreground mb-4">
              {companyInfo.legalName} se réserve le droit de modifier ses prix à tout moment. Toutefois, les produits seront facturés sur la base des tarifs en vigueur au moment de la validation de la commande.
            </p>
            <p className="text-muted-foreground">
              TVA applicable : 20% (taux normal) ou 5,5% (produits alimentaires).
            </p>
          </section>

          <section className="mb-8">
            <h2 className="font-playfair text-2xl font-semibold mb-4">
              Article 4 - Commande
            </h2>
            <h3 className="font-semibold text-lg mb-2">4.1 Passation de commande</h3>
            <p className="text-muted-foreground mb-4">
              Pour passer commande, le client doit :
            </p>
            <ol className="list-decimal list-inside text-muted-foreground mb-4 space-y-2">
              <li>Sélectionner les produits et les ajouter au panier</li>
              <li>Valider le contenu du panier</li>
              <li>Renseigner ses coordonnées de livraison et de facturation</li>
              <li>Choisir le mode de livraison</li>
              <li>Choisir le mode de paiement</li>
              <li>Accepter les CGV</li>
              <li>Valider la commande et procéder au paiement</li>
            </ol>
            <h3 className="font-semibold text-lg mb-2">4.2 Confirmation de commande</h3>
            <p className="text-muted-foreground">
              Un email de confirmation de commande récapitulant les informations de la commande sera envoyé au client. La commande ne sera définitive qu'après réception du paiement intégral.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="font-playfair text-2xl font-semibold mb-4">
              Article 5 - Paiement
            </h2>
            <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 mb-4">
              <p className="text-amber-800 font-medium">
                Note : Ce site est une démonstration. Aucun paiement réel n'est effectué.
              </p>
            </div>
            <p className="text-muted-foreground mb-4">
              Sur un site fonctionnel, les modes de paiement acceptés seraient :
            </p>
            <ul className="list-disc list-inside text-muted-foreground mb-4 space-y-2">
              <li>Carte bancaire (Visa, Mastercard, CB)</li>
              <li>PayPal</li>
              <li>Apple Pay / Google Pay</li>
              <li>Virement bancaire</li>
            </ul>
            <p className="text-muted-foreground">
              Les paiements sont sécurisés par un protocole SSL 256-bit. Les données de paiement sont traitées directement par notre prestataire de paiement et ne sont jamais stockées sur nos serveurs.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="font-playfair text-2xl font-semibold mb-4">
              Article 6 - Livraison
            </h2>
            <h3 className="font-semibold text-lg mb-2">6.1 Zones de livraison</h3>
            <p className="text-muted-foreground mb-4">
              Les livraisons sont effectuées en France métropolitaine. Pour les DOM-TOM et l'étranger, veuillez nous contacter.
            </p>
            <h3 className="font-semibold text-lg mb-2">6.2 Délais de livraison</h3>
            <ul className="list-disc list-inside text-muted-foreground mb-4 space-y-2">
              <li>Livraison standard : 3 à 5 jours ouvrés</li>
              <li>Livraison express : 24 à 48h</li>
              <li>Retrait en boutique : disponible sous 2h</li>
            </ul>
            <h3 className="font-semibold text-lg mb-2">6.3 Frais de livraison</h3>
            <ul className="list-disc list-inside text-muted-foreground mb-4 space-y-2">
              <li>Livraison standard : 4,90€ (gratuite dès 50€ d'achat)</li>
              <li>Livraison express : 9,90€</li>
              <li>Retrait en boutique : gratuit</li>
            </ul>
            <h3 className="font-semibold text-lg mb-2">6.4 Réception</h3>
            <p className="text-muted-foreground">
              À réception, le client doit vérifier l'état du colis. En cas de dommage, il doit émettre des réserves auprès du transporteur et nous contacter dans les 48h.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="font-playfair text-2xl font-semibold mb-4">
              Article 7 - Droit de rétractation
            </h2>
            <p className="text-muted-foreground mb-4">
              Conformément à l'article L221-18 du Code de la consommation, le client dispose d'un délai de 14 jours à compter de la réception du produit pour exercer son droit de rétractation, sans avoir à justifier de motifs ni à payer de pénalités.
            </p>
            <h3 className="font-semibold text-lg mb-2">7.1 Produits exclus</h3>
            <p className="text-muted-foreground mb-4">
              Le droit de rétractation ne s'applique pas aux :
            </p>
            <ul className="list-disc list-inside text-muted-foreground mb-4 space-y-2">
              <li>Produits alimentaires descellés (thés, cafés ouverts)</li>
              <li>Produits personnalisés ou fabriqués sur mesure</li>
              <li>Produits qui ont été descellés et ne peuvent être renvoyés pour des raisons d'hygiène</li>
            </ul>
            <h3 className="font-semibold text-lg mb-2">7.2 Modalités de retour</h3>
            <p className="text-muted-foreground mb-4">
              Pour exercer ce droit, le client doit nous notifier sa décision par email à {companyInfo.email}. Les produits doivent être retournés dans leur emballage d'origine, non utilisés et en parfait état.
            </p>
            <p className="text-muted-foreground">
              Les frais de retour sont à la charge du client, sauf en cas d'erreur de notre part ou de produit défectueux.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="font-playfair text-2xl font-semibold mb-4">
              Article 8 - Garanties
            </h2>
            <h3 className="font-semibold text-lg mb-2">8.1 Garantie légale de conformité</h3>
            <p className="text-muted-foreground mb-4">
              Conformément aux articles L217-4 et suivants du Code de la consommation, le vendeur est tenu de livrer un bien conforme au contrat et répond des défauts de conformité existant lors de la délivrance. Cette garantie s'applique pendant 2 ans à compter de la délivrance du bien.
            </p>
            <h3 className="font-semibold text-lg mb-2">8.2 Garantie des vices cachés</h3>
            <p className="text-muted-foreground">
              Conformément aux articles 1641 et suivants du Code civil, le vendeur est tenu de la garantie à raison des défauts cachés de la chose vendue qui la rendent impropre à l'usage auquel on la destine.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="font-playfair text-2xl font-semibold mb-4">
              Article 9 - Responsabilité
            </h2>
            <p className="text-muted-foreground mb-4">
              {companyInfo.legalName} ne saurait être tenue responsable des dommages indirects résultant de l'achat des produits.
            </p>
            <p className="text-muted-foreground">
              La responsabilité de {companyInfo.legalName} est limitée au montant de la commande concernée.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="font-playfair text-2xl font-semibold mb-4">
              Article 10 - Données personnelles
            </h2>
            <p className="text-muted-foreground mb-4">
              Les données personnelles collectées lors de la commande sont nécessaires au traitement de celle-ci et sont traitées conformément à notre <a href="/politique-confidentialite" className="text-primary hover:underline">Politique de confidentialité</a>.
            </p>
            <p className="text-muted-foreground">
              Le client dispose d'un droit d'accès, de rectification et de suppression de ses données personnelles qu'il peut exercer en nous contactant à {companyInfo.email}.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="font-playfair text-2xl font-semibold mb-4">
              Article 11 - Litiges
            </h2>
            <p className="text-muted-foreground mb-4">
              Les présentes CGV sont soumises au droit français. En cas de litige, une solution amiable sera recherchée en priorité.
            </p>
            <p className="text-muted-foreground mb-4">
              Conformément à l'article L612-1 du Code de la consommation, le client peut recourir gratuitement à un médiateur de la consommation en vue de la résolution amiable du litige.
            </p>
            <p className="text-muted-foreground">
              À défaut, les tribunaux français seront seuls compétents.
            </p>
          </section>

          <section>
            <h2 className="font-playfair text-2xl font-semibold mb-4">
              Article 12 - Service client
            </h2>
            <p className="text-muted-foreground mb-4">
              Pour toute question ou réclamation, notre service client est disponible :
            </p>
            <ul className="text-muted-foreground space-y-2">
              <li><strong>Email :</strong> {companyInfo.email}</li>
              <li><strong>Téléphone :</strong> {companyInfo.phone}</li>
              <li><strong>Courrier :</strong> {companyInfo.legalName}, {companyInfo.address}, {companyInfo.postalCode} {companyInfo.city}</li>
              <li><strong>Horaires :</strong> Du lundi au samedi, de 10h à 19h</li>
            </ul>
          </section>

          <p className="text-sm text-muted-foreground mt-8 pt-8 border-t">
            Dernière mise à jour : Janvier 2024
          </p>
        </div>
      </div>
    </div>
  );
}
