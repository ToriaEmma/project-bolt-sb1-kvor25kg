import React from 'react';
import Breadcrumbs from '../components/Breadcrumbs';

const Terms = () => {
  return (
    <div className="pt-20">
      <Breadcrumbs />
      
      <div className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-8">Mentions Légales</h1>
          
          <div className="prose prose-lg max-w-none">
            <h2>Éditeur du site</h2>
            <p>
              <strong>ELITRANS-CI</strong><br />
              Société à Responsabilité Limitée (SARL)<br />
              Capital social : 10 000 000 FCFA<br />
              Siège social : Zone Industrielle de Vridi, Abidjan, Côte d'Ivoire<br />
              RCCM : CI-ABJ-2011-B-XXXXX<br />
              Numéro de TVA : CI123456789<br />
              Téléphone : +225 27 20 25 30 40<br />
              Email : contact@elitrans-ci.com
            </p>

            <h2>Directeur de la publication</h2>
            <p>M. Jean-Baptiste KOUAME, Directeur Général</p>

            <h2>Hébergement</h2>
            <p>
              Ce site est hébergé par :<br />
              [Nom de l'hébergeur]<br />
              [Adresse de l'hébergeur]<br />
              Téléphone : [Numéro de téléphone]
            </p>

            <h2>Propriété intellectuelle</h2>
            <p>
              L'ensemble de ce site relève de la législation ivoirienne et internationale sur le droit d'auteur 
              et la propriété intellectuelle. Tous les droits de reproduction sont réservés, y compris pour les 
              documents téléchargeables et les représentations iconographiques et photographiques.
            </p>
            <p>
              La reproduction de tout ou partie de ce site sur un support électronique quelconque est formellement 
              interdite sauf autorisation expresse du directeur de la publication.
            </p>

            <h2>Limitation de responsabilité</h2>
            <p>
              Les informations contenues sur ce site sont aussi précises que possible et le site remis à jour à 
              différentes périodes de l'année, mais peut toutefois contenir des inexactitudes ou des omissions.
            </p>
            <p>
              Si vous constatez une lacune, erreur ou ce qui parait être un dysfonctionnement, merci de bien 
              vouloir le signaler par email, à l'adresse contact@elitrans-ci.com, en décrivant le problème de 
              la manière la plus précise possible.
            </p>
            <p>
              Tout contenu téléchargé se fait aux risques et périls de l'utilisateur et sous sa seule responsabilité. 
              En conséquence, ne saurait être tenu responsable d'un quelconque dommage subi par l'ordinateur de 
              l'utilisateur ou d'une quelconque perte de données consécutives au téléchargement.
            </p>

            <h2>Droit applicable et juridiction compétente</h2>
            <p>
              Tout litige en relation avec l'utilisation du site www.elitrans-ci.com est soumis au droit ivoirien. 
              Il est fait attribution exclusive de juridiction aux tribunaux compétents d'Abidjan.
            </p>

            <h2>Liens hypertextes</h2>
            <p>
              Les liens hypertextes mis en place dans le cadre du présent site web en direction d'autres ressources 
              présentes sur le réseau Internet ne sauraient engager la responsabilité d'ELITRANS-CI.
            </p>

            <h2>Services de transport et logistique</h2>
            <p>
              ELITRANS-CI est titulaire des agréments suivants :<br />
              - Commissionnaire agréé en douane<br />
              - Transitaire agréé<br />
              - Transporteur routier de marchandises<br />
              - Agent IATA pour le fret aérien
            </p>

            <h2>Contact</h2>
            <p>
              Pour toute question relative aux mentions légales, vous pouvez nous contacter :<br />
              Email : legal@elitrans-ci.com<br />
              Téléphone : +225 27 20 25 30 40<br />
              Adresse : Zone Industrielle de Vridi, Abidjan, Côte d'Ivoire
            </p>

            <div className="bg-blue-50 p-6 rounded-xl mt-8">
              <p className="text-sm text-blue-800">
                <strong>Dernière mise à jour :</strong> Janvier 2025<br />
                Ces mentions légales peuvent être modifiées à tout moment. Nous vous invitons à les consulter 
                régulièrement.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Terms;