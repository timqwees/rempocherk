import { createFileRoute } from "@tanstack/react-router";
import ServicePage from "@/components/service/ServicePage";
import { SERVICE_PAGES } from "@/components/service/servicePages";
import { serviceHead } from "@/components/service/pageHead";

const PAGE = SERVICE_PAGES["remont-novostrojki"];

export const Route = createFileRoute("/uslugi/remont-novostrojki")({
  head: () => serviceHead(PAGE),
  component: () => <ServicePage page={PAGE} />,
});