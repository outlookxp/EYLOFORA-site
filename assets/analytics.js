document.addEventListener("click", (event) => {
  const link = event.target.closest("[data-amazon-cta]");
  if (!link || typeof window.gtag !== "function") return;
  window.gtag("event", "amazon_click", {
    product_slug: link.dataset.productSlug,
    placement: link.dataset.placement,
    attribution_status: link.dataset.attributionStatus,
    transport_type: "beacon",
  });
});
