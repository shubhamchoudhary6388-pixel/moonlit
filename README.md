# MoonLit Café — Official Website

A pure HTML5, CSS3, and Vanilla JavaScript website for **MoonLit Café**.

## Quick Configuration (`js/script.js`)

All café contact details, opening hours, Google Maps links, reservation limits, menu items, gallery entries, and sample testimonials live inside `CAFE_CONFIG` at the top of `js/script.js`:

- **`whatsappNumber`**: Digits only with country code (no `+`, spaces, brackets, or dashes), e.g., `"919876543210"`.
- **`phoneNumber`**, **`email`**, **`address`**, **`instagram`**: Update once to hydrate the Contact section, Footer, and Schema.org JSON-LD automatically.
- **`mapsUrl`** & **`mapsEmbedUrl`**: Set your Google Maps directions link and Google Maps `https://www.google.com/maps/embed?...` iframe URL.
- **`openingHours`**: Update weekday and weekend hours.
- **`reservation`**: Adjust `maxGuests` and available `timeSlots`.
- **`menuItems`**: Edit prices (₹), descriptions, categories, or featured highlights.
- **`sampleTestimonials`**: Replace the three sample impressions with genuine guest feedback.

## SEO Deployment Checklist

1. Replace the placeholder contact details in `CAFE_CONFIG`.
2. Add a `robots.txt` and `sitemap.xml` pointing to your live domain root when deploying.
3. Verify your Open Graph preview image and `CafeOrCoffeeShop` JSON-LD once your domain is live.
