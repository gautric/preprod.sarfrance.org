---
title: "Contact"
description: "SAR France Secretariat in Paris, NSSAR headquarters in Louisville and online contact form"
layout: "contact"
type: "contact"
lastUpdate: 2026-07-04
---

### Page Contents

- [Secretariat](#secretariat) – Address, office hours and contact details
- [NSSAR Headquarters](#nssar-headquarters) – National Society SAR in Louisville
- [Social Media](#social-media) – Follow SAR France on Facebook, Instagram, LinkedIn and X
- [Contact Form](#contact-form) – Write to us online

<div class="contact-top">
<div>

## Secretariat {#secretariat}

**Address**: {{< address >}}  
**Office hours**: Tuesday and Thursday from 9:30 AM to 6:00 PM  
**Email**: {{< contact "email" >}}  
**Phone**: {{< contact "phone" >}}

</div>
<div>

## Location

<div id="map-paris" class="contact-map" data-popup="SAR France Secretariat<br>20 rue Bosquet, 75007 Paris" aria-label="SAR France secretariat location, 20 rue Bosquet, 75007 Paris"></div>

</div>
</div>

<div class="contact-top">
<div>

## NSSAR Headquarters {#nssar-headquarters}

SAR France is affiliated with the National Society Sons of the American Revolution (NSSAR), headquartered in Louisville, Kentucky, United States.

**Address**: {{< address "nssar" >}}  
**Website**: [www.sar.org](https://www.sar.org)

</div>
<div>

## Location

<div id="map-louisville" class="contact-map" data-popup="NSSAR Headquarters<br>809 W Main St, Louisville, KY 40202" aria-label="NSSAR Headquarters, 809 West Main Street, Louisville, Kentucky"></div>

</div>
</div>

## Social Media {#social-media}
Follow SAR France news on social media:

{{< social >}}

## Contact Form {#contact-form}

If the form is unavailable, please email the Secretariat at [{{< contact >}}](mailto:{{< contact >}}).

<form class="contact-form" method="post" hidden novalidate>
  <div class="form-row">
    <div class="form-group">
      <label for="nom">Last Name <span class="required" aria-hidden="true">*</span></label>
      <input type="text" id="nom" name="nom" placeholder="Your last name" required>
    </div>
    <div class="form-group">
      <label for="prenom">First Name <span class="required" aria-hidden="true">*</span></label>
      <input type="text" id="prenom" name="prenom" placeholder="Your first name" required>
    </div>
  </div>
  <div class="form-group">
    <label for="email">Email Address <span class="required" aria-hidden="true">*</span></label>
    <input type="email" id="email" name="email" placeholder="your@email.com" required>
  </div>
  <div class="form-group">
    <label for="objet">Subject <span class="required" aria-hidden="true">*</span></label>
    <select id="objet" name="objet" required>
      <option value="" disabled selected>Choose a subject</option>
      <option value="information">Information request</option>
      <option value="adhesion">Membership</option>
      <option value="activites">Participation in activities</option>
      <option value="genealogie">Genealogical research</option>
      <option value="autre">Other</option>
    </select>
  </div>
  <div class="form-group">
    <label for="message">Message <span class="required" aria-hidden="true">*</span></label>
    <textarea id="message" name="message" rows="6" placeholder="Your message…" required></textarea>
  </div>
  <p class="form-note">Fields marked with <span class="required">*</span> are required.</p>
  <div class="form-feedback" id="form-feedback" role="alert" aria-live="polite"></div>
  <div id="turnstile-container" class="turnstile-box"></div>
  <button type="submit" class="btn btn-primary form-submit" id="form-submit">Send</button>
</form>

## Learn More

- [Join Us](/en/contact/nous-rejoindre/) – Admission requirements, documents to provide and registration fees
- [Dues and Donations](/en/contact/cotisation/) – Online payment, dues amounts and tax benefit
- [Legal Notice](/en/contact/mentions-legales/) – Publisher, hosting, terms of use and data protection (GDPR)
