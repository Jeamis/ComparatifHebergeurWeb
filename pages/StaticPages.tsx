import React from 'react';
import { GenericTextPage } from './GenericTextPage';

export const About = () => (
    <GenericTextPage 
        title="À Propos" 
        content={
            <>
                <p className="text-lg mb-6">Bienvenue sur Comparatif Hébergeur Web, votre source indépendante pour choisir la meilleure solution d'hébergement en 2026.</p>
                <h3>Notre Mission</h3>
                <p>Le marché de l'hébergement web est complexe. Entre les offres "illimitées" qui ne le sont pas et les prix qui doublent au renouvellement, il est difficile de s'y retrouver. Notre mission est de tester, vérifier et comparer les offres réelles pour vous faire gagner du temps et de l'argent.</p>
                <h3>Notre Méthodologie</h3>
                <p>Nous achetons anonymement les hébergements que nous testons. Nous installons des sondes de performance et nous contactons le support à différentes heures pour évaluer la réactivité.</p>
            </>
        } 
    />
);

export const Contact = () => (
    <GenericTextPage 
        title="Contact" 
        content={
            <>
                <p className="text-lg mb-6">Vous avez une question sur un hébergeur ou vous souhaitez nous signaler une erreur ?</p>
                <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
                    <p><strong>Email :</strong> contact@comparatif-hebergeur-web.com</p>
                    <p className="mt-4">Nous essayons de répondre à toutes les demandes sous 48h ouvrées.</p>
                </div>
            </>
        } 
    />
);