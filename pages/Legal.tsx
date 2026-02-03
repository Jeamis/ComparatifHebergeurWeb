import React from 'react';
import { GenericTextPage } from './GenericTextPage';

export const MentionsLegales = () => (
    <GenericTextPage 
        title="Mentions Légales" 
        content={
            <>
                <h3>Éditeur du site</h3>
                <p>
                    Nom du site : comparatif-hebergeur-web.com<br/>
                    Responsable de publication : [Nom / Société]<br/>
                    Adresse : [Adresse complète]<br/>
                    Email : [Email de contact]
                </p>
                <h3>Hébergement du site</h3>
                <p>
                    Le site est hébergé par la société <strong>LWS (Ligne Web Services)</strong>.
                </p>
            </>
        } 
    />
);

export const Disclaimer = () => (
    <GenericTextPage 
        title="Disclaimer affiliation" 
        content={
            <>
                <p>
                    Le site comparatif-hebergeur-web.com participe à des programmes d’affiliation.
                </p>
                <p>
                    Cela signifie que certains liens présents sur le site peuvent générer une commission pour l’éditeur, sans surcoût pour l’utilisateur.
                </p>
                <p>
                    Ces commissions permettent de financer le fonctionnement du site et les tests indépendants réalisés. Les classements et avis restent indépendants et basés sur des critères objectifs.
                </p>
            </>
        } 
    />
);

export const Privacy = () => (
    <GenericTextPage 
        title="Politique de confidentialité (RGPD)" 
        content={
            <>
                <h3>Données collectées</h3>
                <p>
                    Le site peut collecter les données suivantes :
                </p>
                <ul>
                    <li>Adresse IP</li>
                    <li>Données de navigation</li>
                    <li>Cookies</li>
                </ul>
                <p>Aucune donnée personnelle sensible n’est collectée.</p>
                <h3>Finalité</h3>
                <p>
                    Les données sont collectées à des fins de :
                </p>
                <ul>
                    <li>statistiques de fréquentation</li>
                    <li>amélioration de l’expérience utilisateur</li>
                    <li>analyse de performance</li>
                </ul>
                <h3>Droits des utilisateurs</h3>
                <p>
                    Conformément au RGPD, l’utilisateur dispose d’un droit d’accès, de rectification et de suppression de ses données.
                </p>
            </>
        } 
    />
);

export const Cookies = () => (
    <GenericTextPage 
        title="Politique cookies" 
        content={
            <>
                <p>
                    Le site utilise des cookies à des fins de mesure d’audience et d’optimisation.
                </p>
                <p>
                    Un bandeau de consentement permet à l’utilisateur d’accepter ou refuser les cookies.
                </p>
            </>
        } 
    />
);

export const Terms = () => (
    <GenericTextPage 
        title="Conditions Générales d’Utilisation (CGU)" 
        content={
            <>
                <p>
                    L’utilisation du site comparatif-hebergeur-web.com implique l’acceptation pleine et entière des présentes conditions générales d’utilisation.
                </p>
                <p>
                    Le site a pour objet de fournir des informations comparatives et des avis sur les services d’hébergement web.
                </p>
                <p>
                    Les informations publiées sont fournies à titre indicatif et peuvent évoluer.
                </p>
            </>
        } 
    />
);