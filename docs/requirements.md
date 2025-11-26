# Brigade Portfolio Generator: Beta Specifications

## 1. Overview

The **Brigade Portfolio Generator (Beta)** is a prototype tool that allows culinary students to create a professional digital portfolio showcasing their work, background, and skills.

The beta focuses entirely on empowering students — making it easy to build and personalize a polished portfolio that can be shared with employers or printed. Later phases will add restaurant and recruiter access, but this prototype centers on student creation, verification, and presentation.

The generator produces two linked outputs:

1.  **A personal webpage portfolio**: an online landing page similar to a LinkedIn profile, where employers can view a student’s work and verified recommendations.
2.  **A downloadable PDF version**: a stylized, printable version of the portfolio suitable for externship or job applications.

## 2. Core Goals

- Help culinary students showcase their craft and experience without design skills.
- Introduce credibility and trust through verified recommendations.
- Create standardized, high-quality portfolios that can be easily compared and filtered in future phases.
- Protect student privacy through automatic metadata scrubbing.
- Provide 4-5 professional design templates built by Renee Pearce (the graphic designer).

## 3. Portfolio Structure (Content Framework)

Each generated portfolio includes the following sections:

### 1. About Me

- Headshot or professional image (solo, face visible)
- Short bio (background, cooking philosophy, goals)
- Contact information (email, phone optional)
- Social media links (optional)
- “References available upon request” note

### 2. Education & Experience

- Culinary school(s) attended
- Certifications (safety, allergen, dietary, etc.)
- Work history (restaurant name, position, dates, description)
- Externships or apprenticeships

### 3. Recognitions & Achievements

- Awards, competitions, media features, guest appearances, testimonials
- Optional logos or photos

### 4. Food Photography

- Gallery of dishes with hover overlays showing:
  - Dish name
  - Tags (cuisine, year, technique)
- Photos automatically stripped of metadata

### 5. Recipes & Menus

- Upload or write signature recipes or sample menus
- Add creative notes or dish stories

### 6. Skills & Specialties

- Tag-based system from a standardized pool (e.g., Pastry, Vegan, Sous-vide, Menu Design, Management)
- Optional proficiency levels or brief notes

### 7. Services / Roles Sought

- Predefined tags (e.g., “Private Chef,” “Catering,” “Recipe Development”)
- Short free-text description of the roles they’re looking for

### 8. Verified References & Recommendations

This section allows students to collect and display verified recommendations directly within their portfolio.

**How it works:**

1.  **Request**: In the generator, students can enter the name, title, and email of people they’d like to request a reference from (chefs, instructors, supervisors, peers, etc.).
2.  **Email**: The system automatically sends a templated email to each recipient containing:
    - A short explanation of Brigade and the student’s request
    - A secure link to a reference submission form
3.  **Submission**: The referee clicks the link, writes their recommendation, and submits it through a simple form.
4.  **Verification & Display**: Once submitted, the recommendation is:
    - Verified (sender name, title, and email captured automatically)
    - Stored in the student’s account
    - Added to the student’s portfolio References section, displaying:
      - Referee name
      - Title / workplace
      - Short quote or summary (with option to expand full text)

_Note: Students cannot edit these submissions (only choose to hide or display them). In the PDF version, these recommendations appear as formatted testimonial blocks with attribution._

This feature establishes credibility and authenticity, allowing future employers to see verified, real-world endorsements directly within each portfolio.

## 4. Web Portfolio (Beta Website Version)

**Core features:**

- Clean, mobile-responsive layout
- Hover overlays on dish photos (tags visible)
- “Download PDF” button visible on every page
- Editable anytime through the generator dashboard
- 4–5 design templates with distinct styles
- Automatic photo metadata removal
- Dedicated References section at the end of each portfolio displaying verified recommendations in a clean card or quote format

## 5. Downloadable PDF Portfolio

The PDF mirrors the web portfolio but is formatted for print.

**Key features:**

- Portrait layout (A4 / Letter)
- Same design theme as selected for web version
- Includes all main sections plus a final References page showing verified recommendations
- Concise (8–15 pages)
- Optimized for readability and file size
- Contact info on front or last page

## 6. Student Experience (Beta Workflow)

1.  **Access the Generator**: Student opens secure generator portal (via school or invite link).
2.  **Choose a Template**: Select from 4–5 visual styles.
3.  **Input Information**: Guided step-by-step form (About Me → Experience → Skills → Gallery → References).
4.  **Upload Photos**: Upload multiple images with automatic metadata scrubbing and tagging.
5.  **Add References**: Enter emails of mentors or supervisors → automated reference request emails sent → verified recommendations automatically populate into portfolio once submitted.
6.  **Preview & Edit**: Live preview of how portfolio looks in selected theme.
7.  **Generate Output**: System generates both web and PDF versions.
8.  **Share or Print**: Copy webpage link or download PDF.

## 7. Technical & Functional Scope (Beta)

- **Metadata Scrubbing**: automatic removal of EXIF data on upload.
- **Image Optimization**: compression and resizing for fast load.
- **Tag System**: standardized, pre-approved tag pool for cuisines, skills, and services.
- **References Subsystem**:
  - Email automation for reference requests (templated message).
  - Unique secure links for referees to submit recommendations.
  - Auto-verification of referee identity (email + optional title confirmation).
  - Admin oversight for spam prevention (optional).
- **Editable Dashboard**: user-friendly interface for updating portfolio content.
- **Template Styling**: consistent across web and PDF outputs.
- **PDF Generation**: via server-side rendering engine.
- **Privacy**: students control visibility; references stored securely.

## 8. Out of Scope for Beta

- Restaurant/employer browsing and filtering
- Analytics or portfolio engagement metrics
- Admin dashboards or moderation tools
- Video or blog features
- Custom tag submission workflows

## 9. Deliverables for Beta Presentation

- **Working generator prototype**
  - Includes reference request and verification functionality
- **4–5 design templates**
  - Web + PDF pairings designed by Brigade’s designer
- **3 demo student portfolios**
  - Each showing references, photo gallery, and downloadable PDF
- **Presentation / demo deck**
  - Walkthrough of generator workflow and example outputs

## 10. Summary Checklist

### Core Functionality

- [ ] Web + PDF portfolio generation
- [ ] Editable sections (bio, experience, skills, gallery, references)
- [ ] Verified reference system (email → submission → auto-insert)
- [ ] Tag-based inputs for standardization
- [ ] Photo metadata scrubbing
- [ ] Template/theme selection

### Design & Output

- [ ] Clean, professional layouts
- [ ] Consistent typography and structure
- [ ] References section formatted elegantly (web + PDF)

### Privacy & Credibility

- [ ] Automatic EXIF removal
- [ ] Verified recommendations only (not editable by students)
- [ ] Option to hide/display references

### Beta Presentation

- [ ] Demo portfolios with real references
- [ ] Smooth workflow from input → generation → published outputs

---

## 11. Tag Pool / Structure

### 1. Core Categories

| Category                         | Description                                         |
| :------------------------------- | :-------------------------------------------------- |
| **Cuisine**                      | Tags by regional or cultural cuisine styles         |
| **Expertise / Techniques**       | Core culinary methods and technical skills          |
| **Specializations**              | Niche skill sets and focus areas                    |
| **Dietary / Nutrition**          | Tags for health, allergen, or dietary expertise     |
| **Services Offered**             | The type of work or role the student seeks          |
| **Front / Back of House Roles**  | For broader hospitality or kitchen function clarity |
| **Education / Certification**    | Industry credentials or areas of study              |
| **Setting / Environment**        | Type of kitchen or service environment experience   |
| **Tools / Technology**           | Equipment or software proficiency                   |
| **Creative & Leadership Skills** | Broader professional traits                         |
| **Language / Cultural Tags**     | Useful for multilingual or international kitchens   |

### 2. Cuisine Tags

_(Organized by major regional categories; these will power filtering by restaurant type.)_

- **European**: French, Italian, Spanish, Greek, Mediterranean, Nordic / Scandinavian, British / Modern European
- **Asian**: Japanese, Chinese, Korean, Thai, Vietnamese, Indian, Southeast Asian Fusion
- **American**: New American, Southern / Cajun / Creole, Tex-Mex, Californian, BBQ / Smokehouse
- **Latin & Caribbean**: Mexican, Peruvian, Brazilian, Argentinian, Caribbean / West Indian
- **Middle Eastern & African**: Lebanese, Turkish, Moroccan, Persian / Iranian, North African, West African / Nigerian, Ethiopian
- **Modern / Fusion**: Contemporary Fusion, Plant-Based Fusion, Global Street Food, Molecular / Experimental

### 3. Expertise / Technique Tags

_(Represents the “craft” and skill level of the student.)_

- Butchery
- Fish Fabrication
- Charcuterie
- Pastry & Baking
- Chocolatier / Confectionery
- Breadmaking / Sourdough
- Pasta Making
- Sauce / Stock Preparation
- Garde Manger
- Plating & Presentation
- Sous-vide Cooking
- Fermentation
- Pickling
- Smoking / Curing
- Grilling / Yakitori
- Stir-fry / Wok Technique
- Precision Knife Skills
- Menu Development
- Recipe Writing
- Menu Costing
- Inventory Management
- Kitchen Safety / Sanitation
- Allergen Awareness
- Catering Logistics

### 4. Specialization Tags

_(Distinct expertise or focus areas that demonstrate differentiation.)_

- Fine Dining
- Casual Dining
- Tasting Menu Design
- Pastry Arts
- Baking Arts
- Savory Kitchen
- Banquet / High-Volume Production
- Farm-to-Table
- Sustainable Sourcing
- Food Science & R&D
- Molecular Gastronomy
- Experimental Cuisine
- Food Styling / Photography
- Event / Catering Management
- Beverage Pairing
- Bar / Mixology Collaboration
- Culinary Instruction
- Nutritional Menu Design

### 5. Dietary / Nutrition Tags

_(Critical for health-forward restaurants and catering operations.)_

- Vegan
- Vegetarian
- Pescatarian
- Gluten-Free
- Dairy-Free
- Nut-Free
- Halal
- Kosher
- Low-Sodium
- Keto
- Paleo
- Plant-Based
- Holistic Nutrition
- Functional Foods
- Allergy-Aware Cooking

### 6. Services Offered

_(This is what employers will later use to filter for matching needs.)_

- Private Chef
- Catering
- Meal Prep Services
- Menu Consulting
- Recipe Development
- Pop-Up Chef
- Event Chef
- Freelance / On-Call Cook
- Food Styling / Photography
- Culinary Instructor / Tutor
- Product Development / R&D
- Kitchen Operations Consultant
- Test Kitchen Assistant
- Bakery Operations
- Restaurant Launch / Opening Support

### 7. Front / Back of House Roles

_(For mixed-experience students who’ve worked across hospitality.)_

**Back of House**

- Line Cook
- Prep Cook
- Sous Chef
- Executive Chef
- Pastry Chef
- Baker
- Extern / Apprentice
- Culinary Intern

**Front of House**

- Server
- Bartender
- Sommelier
- Barista
- Host / Hostess
- Floor Manager

### 8. Education / Certification Tags

_(Auto-filled from drop-downs or verified fields later.)_

- ServSafe Certified
- HACCP Certified
- First Aid / CPR
- Allergen Awareness Certified
- Food Handler’s Permit
- Wine & Beverage Certificate
- Culinary Management Diploma
- Hospitality Management Degree
- Nutrition & Wellness Certificate
- Baking & Pastry Arts Diploma

### 9. Setting / Environment Tags

_(Adds context to work experience or preferred environment.)_

- Restaurant Kitchen
- Bakery / Patisserie
- Hotel / Resort
- Catering Kitchen
- Private Residence / Yacht
- Event Venue
- Commissary Kitchen
- Food Truck
- Pop-Up Concept
- Culinary School Lab
- R&D Facility
- Corporate Dining
- Farm / Agricultural Setting

### 10. Tools / Technology Tags

_(Helpful for modern kitchens and AI-era culinary innovation.)_

- Microsoft Excel / Inventory Systems
- POS Systems (Toast, Square, etc.)
- Scheduling Software (7shifts, HotSchedules)
- Recipe Management Software
- CAD / Kitchen Design Software
- Temperature Control Systems
- Sous-vide Equipment
- Blast Chiller
- Induction Cooking
- Thermomix
- 3D Food Printing (Emerging)

### 11. Creative & Leadership Tags

_(For showcasing professional maturity beyond kitchen skills.)_

- Team Leadership
- Mentorship / Training
- Cross-Department Collaboration
- Creativity & R&D
- Problem Solving Under Pressure
- Time Management
- Cost Efficiency
- Menu Innovation
- Seasonal Ingredient Planning
- Client Relationship Management

### 12. Language & Cultural Tags

_(Useful for international kitchens or culturally rooted cuisines.)_

- English
- Spanish
- French
- Italian
- Japanese
- Mandarin
- Korean
- Hindi
- Portuguese
- Arabic
- Multicultural Background
- Cross-Cultural Cuisine Experience

### 13. Photo / Portfolio Tag Overlays (for hover feature)

_(These are the standardized short metadata tags that appear on images.)_

- **Visible on hover overlay**:
  - Cuisine (e.g., “Japanese”)
  - Dish Type (e.g., “Entrée,” “Dessert”)
  - Year (auto or manual)
  - Setting (e.g., “Externship – Nobu NY”)
  - Technique (optional, e.g., “Sous-vide”)
  - Occasion (optional, e.g., “Competition – 2024 ICE Finals”)

### 14. Tag Governance Plan (for the beta)

- **For the beta**:
  - Students select from pre-set tags in dropdowns.
  - New tags cannot be added yet (locked to this pool).
  - The tag pool is stored as a standardized taxonomy — ensuring consistent labeling for filtering once the restaurant portal launches.
  - Each tag can belong to multiple categories (e.g., “Sous-vide” = Technique + Tag overlay)
