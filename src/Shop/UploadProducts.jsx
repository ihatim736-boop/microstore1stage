import { useEffect } from "react";
import { fs } from "../Config";
import productsData from "../products.json";

const UploadProducts = () => {

  useEffect(() => {

    const run = async () => {
      try {

        console.log("START...");

        for (let product of productsData) {

          await fs.collection("products").doc(String(product.id)).set({
            ...product,
            img: `/images/${product.img}`
          });

          console.log("Added:", product.name);
        }

        console.log("DONE ✅");

      } catch (e) {
        console.error("UPLOAD ERROR:", e);
      }
    };

    run();

  }, []);

  return <h2>Uploading...</h2>;
};

export default UploadProducts;