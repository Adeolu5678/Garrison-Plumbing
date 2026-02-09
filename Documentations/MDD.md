# Master Design Document (MDD): Garrison Plumbing
**Aesthetic:** Neo-Brutalist Industrial
**Prompt for Stitch/Antigravity:**

> **Act as a Senior UI/UX Designer.** create a high-fidelity landing page for "Garrison Plumbing LLC".
>
> **Visual Direction:**
> *   **Style:** Neo-Brutalism. Hard edges, thick borders (2px solid #0EA5E9), high contrast. No gradients.
> *   **Layout:** Asymmetrical grid (Bento style). Elements feel bolted together.
> *   **Colors:** Background #0F172A (Deep Slate), Accent #F59E0B (Industrial Amber).
> *   **Typography:** Headings in `Space Grotesk` (Bold, geometric). Body in `DM Sans`.
>
> **Structure:**
> 1.  **Hero:** "PLUMBING. DONE. RIGHT." in massive type. Amber "CALL NOW" button (hard shadow).
> 2.  **Services (Bento Grid):**
>     *   Card 1: "EMERGENCY" (Wrench Icon) - Red border.
>     *   Card 2: "NEW BUILD" (Blueprint Icon) - Cyan border.
>     *   Card 3: "REMODELS" (House Icon) - White border.
> 3.  **Trust Signals:** "LICENSED #M-42199" badge. "SERVING BUDA & AUSTIN" text.
> 4.  **Footer:** Simple grid. Contact, Socials, Map.
>
> **Code Output:** React + Tailwind CSS. Responsive. Ensure mobile-first performance.

---

## Component Specs

### 1. Hero Section
*   **Layout:** Split screen (Desktop), Stacked (Mobile).
*   **Image:** Black & white photo of pipes/tools, high contrast, overlaid with Amber text.
*   **Interaction:** Button hover: Translate X/Y by 4px (hard shadow effect).

### 2. Service Cards
*   **Style:** Neo-Brutalist Cards. 2px border. No border-radius.
*   **Hover:** Background fill change to Accent color. Text becomes black.
*   **Iconography:** Lucide React (Stroke width 2px).

### 3. Copywriting (The Voice)
*   **Headline:** "PLUMBING. DONE. RIGHT."
*   **Subhead:** "Industrial precision for your home. We fix leaks, install systems, and handle the dirty work. Fast."
*   **CTA:** "GET GARRISON" (Primary), "CALL (512) 555-0199" (Secondary).
