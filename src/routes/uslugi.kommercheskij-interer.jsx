import { createFileRoute } from "@tanstack/react-router";
import ServicePage from "@/components/service/ServicePage";
import { SERVICE_PAGES } from "@/components/service/servicePages";
import { serviceHead } from "@/components/service/pageHead";

const PAGE = SERVICE_PAGES["kommercheskij-interer"];

export const Route = createFileRoute("/uslugi/kommercheskij-interer")({
  head: () => serviceHead(PAGE),
  component: () => <ServicePage page={PAGE} />,
});