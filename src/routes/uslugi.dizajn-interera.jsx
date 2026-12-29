import { createFileRoute } from "@tanstack/react-router";
import ServicePage from "@/components/service/ServicePage";
import { SERVICE_PAGES } from "@/components/service/servicePages";
import { serviceHead } from "@/components/service/pageHead";

const PAGE = SERVICE_PAGES["dizajn-interera"];

export const Route = createFileRoute("/uslugi/dizajn-interera")({
  head: () => serviceHead(PAGE),
  component: () => <ServicePage page={PAGE} />,
});