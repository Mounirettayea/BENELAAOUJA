import { createClient } from '@supabase/supabase-js';
const url = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const key = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;
export const supabase = url && key ? createClient(url, key) : null;
export const whatsappNumber = (import.meta.env.VITE_WHATSAPP_NUMBER || '212662609371').replace(/\D/g,'');
export const whatsappLink = (message: string) => `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
export const services = [
 {title:'Soins & prévention',desc:'Contrôle, détartrage et conseils pour préserver votre sourire.',icon:'✦'},
 {title:'Esthétique dentaire',desc:'Des solutions adaptées pour retrouver un sourire harmonieux.',icon:'✧'},
 {title:'Soins conservateurs',desc:'Prise en charge des caries et restauration dentaire.',icon:'◈'},
 {title:'Prothèse dentaire',desc:'Des solutions pour restaurer confort et fonction.',icon:'◇'},
 {title:'Urgences dentaires',desc:'Contactez le cabinet pour être orienté rapidement.',icon:'＋'},
 {title:'Hygiène bucco-dentaire',desc:'Un accompagnement personnalisé au quotidien.',icon:'⌁'}
];