# Interactive Website

Ontwerp en maak een interactieve website voor een opdrachtgever.

De instructie vind je in: [WIKI](https://github.com/fdnd-task/fix-the-flow-interactive-website/wiki)

# Gemeente-iconen
<!-- Geef je project een titel en schrijf in één zin wat het is -->
Een open en rechtenvrije iconenset voor Nederlandse gemeenten, waarmee bezoekers eenvoudig iconen en illustraties kunnen vinden en gebruiken.

## Beschrijving
<!-- In de Beschrijving staat hoe je project er uit ziet, hoe het werkt en wat je er mee kan. -->
Voor de opdrachtgever OpenGemeenten heb ik gewerkt aan het verbeteren en uitbreiden van de website Gemeente-Iconen.

DDe bestaande iconenset bestaat uit ongeveer 250 iconen in vier verschillende varianten: Line, Fill, Regular en Diapositive. De iconen zijn bedoeld voor gemeentelijke websites en kunnen gebruikt worden voor bijvoorbeeld navigatie, formulieren en toptaken.

Mijn opdracht was om de website verder te ontwikkelen en gebruiksvriendelijker te maken. Hierbij heb ik gekeken naar de structuur, vormgeving, toegankelijkheid en verschillende interactieve mogelijkheden.

Ik heb onder andere gewerkt aan de volgende onderdelen:

- **Homepage:** een introductie van de website 
- **Iconen:** een overzicht met zoekfunctie en filters om iconen makkelijker te vinden.
- **Icoondetailpagina:** extra informatie over een specifiek icoon.
- **Illustraties:** een overzicht van beschikbare illustraties.
- **Doe mee:** een formulier waarmee bezoekers ideeën voor nieuwe iconen of illustraties kunnen insturen.
- **Rechtenvrij:** informatie over het gebruik van de iconen.
- **Credits:** informatie over de gebruikte bronnen.
- **Privacyverklaring:** informatie over de verwerking van persoonsgegevens.
- **404-error pagina:** een pagina die verschijnt als iets op de site niet meer bestaat.

Ook heb ik gewerkt aan de navigatie, waaronder een hamburgermenu voor kleinere schermen.

<!-- Voeg een link toe naar Github Pages 🌐-->
**Bekijk de website:** [Gemeente-iconen](https://queeny2003.github.io/fix-the-flow-interactive-website/)

<!-- Voeg een mooie poster visual toe 📸 -->
![image alt](https://github.com/Queeny2003/fix-the-flow-interactive-website/blob/main/Homepage-laptop.png)


<!-- Voeg eventueel extra screenshots toe van de iconenpagina en het inzendformulier 📸 -->
![image alt](https://github.com/Queeny2003/fix-the-flow-interactive-website/blob/main/Iconenpage-laptop.png)
![image alt](https://github.com/Queeny2003/fix-the-flow-interactive-website/blob/main/Inzendformulier-laptop.png)

## Kenmerken
<!-- Bij Kenmerken staat welke technieken zijn gebruikt en hoe. Wat is de HTML structuur? Wat zijn de belangrijkste dingen in CSS? Wat is er met JS gedaan en hoe? -->

### HTML - Icoonvarianten
Met radio buttons kunnen bezoekers kiezen tussen vier icoonvarianten: Line, Fill, Regular en Diapositive.
<!-- code toevoegen + screenshot met hoe het is geworden -->
```
<input type="radio" name="variant" id="variant-line" checked>
<label for="variant-line">Line</label>
```
<img src="https://github.com/Queeny2003/fix-the-flow-interactive-website/blob/main/Icoonvarianten-radio-buttons.png?raw=true" alt="Homepage op mobiel" width="300">

### CSS - Varianten verwisselen
Met CSS :has() en :checked worden de juiste iconen getoond zonder Javascript.
```
main:has(#variant-fill:checked) .variant-line {
  display: none;
}

main:has(#variant-fill:checked) .variant-fill {
  display: block;
}
```

### CSS - Responsive design
Met CSS Grid en media queries past het iconenraster zich aan verschillende schermformaten aan.
<!-- code toevoegen + screenshot met hoe het is geworden -->
```
.iconen-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
}

@media (min-width: 768px) {
  .iconen-grid {
    grid-template-columns: repeat(4, 1fr);
  }
}
```
<img src="https://github.com/Queeny2003/fix-the-flow-interactive-website/blob/main/Homepage-mobile.png?raw=true" alt="Homepage op mobiel" width="300">

### JavaScript – Interactieve onderdelen
JavaScript gebruik ik onder andere voor het openen en sluiten van het hamburgermenu en het inzendformulier.

## Bronnen
- [OpenGemeenten - Design challenge](https://github.com/fdnd-agency/gemeenteniconen.nl/wiki/Design-Challenge)
- [MDN Web Docs](https://developer.mozilla.org/)
- [W3C - Web Accessibility Initiative](https://www.w3.org/WAI/)
- [NL Design System](https://nldesignsystem.nl)
- [Figma](https://www.figma.com/design/uS01EQe24u7XbNXwXGqZLv/GemeentenIconen-opdracht?m=auto&t=6Z2y3VsDoNjsVzH1-6)
- [README](https://www.geeksforgeeks.org/git/what-is-readme-md-file/)
- [Mockup schermen](https://websitemockupgenerator.com)


## Licentie

This project is licensed under the terms of the [MIT license](./LICENSE).

