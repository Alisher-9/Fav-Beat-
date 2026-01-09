import { useEffect } from "react";
import "./animation.css"

export const useScrollReveal = () => {
  useEffect(() => {
    const elements = document.querySelectorAll(".nav_link, .logo_link, .nav_btn, .nav_icon, .header_content, .header_description, .header_animation, .work_title, .work_descrption, .number, .card_icon, .all_title, .work_card-text, .artist_card-img, .artist_card-name, .artist_card-type, .artist_card, .work_card, .badge, .title, .subtitle, .list-item, .right, .check_card, .price-box, .testi-card, .voise_descrpiton, .all_text, .vlist_card, .voise_list-title, .voise_card, .page_title, .v_card, .pricing_about-content, .quiz_card, .mission_img, .about_Heffec, .contact_inp_card, .contact_title, .contact_label, .contact_inp,.contact_inf_card, .inf_card, .social_card, .quick_card, .map_card, .in_label, .inp_icon_card,.in_card_quiz");

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("show");
        }
      });
    });

    elements.forEach((el) => observer.observe(el));
  }, []);
};

