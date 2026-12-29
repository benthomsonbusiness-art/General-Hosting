import { CARE_PRICE, SETUP_HALF, SETUP_ITEMS, SETUP_PRICE } from "@/content/offer";

/** The itemized setup bill. Used on the homepage and the pricing page. */
export function Bill() {
  return (
    <table className="hc-bill">
      <caption className="sr-only">What setup includes and what it costs</caption>
      <tbody>
        {SETUP_ITEMS.map((item) => (
          <tr key={item}>
            <th scope="row">{item}</th>
            <td>Included</td>
          </tr>
        ))}
        <tr className="hc-total">
          <th scope="row">Setup, once</th>
          <td>{SETUP_PRICE}</td>
        </tr>
        <tr className="hc-split">
          <th scope="row">To start</th>
          <td>{SETUP_HALF}</td>
        </tr>
        <tr className="hc-split">
          <th scope="row">After you&apos;ve watched it work</th>
          <td>{SETUP_HALF}</td>
        </tr>
        <tr className="hc-split">
          <th scope="row">Care after the first month, if you want it</th>
          <td>{CARE_PRICE} a month</td>
        </tr>
      </tbody>
    </table>
  );
}
