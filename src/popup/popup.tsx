import React, { useEffect } from "react";
import ReactDOM from "react-dom/client";
import Main from "@/components/main";
import Input from "@/components/input";
import Button from "@/components/button";
import Alert from "@/components/alert";
import Footer from "@/components/footer";
import usePopupStore from "@/popup/popupStore";

const App: React.FC = () => {
  const { image, error, setImage, setValue, removeValue, loadValue } =
    usePopupStore();

  useEffect(() => {
    loadValue();
  }, [loadValue]);

  return (
    <div>
      <Main />
      <div className="relative mx-4 mb-2 flex flex-col border-gray-400">
        <label
          htmlFor="value"
          className="my-1.5 block text-sm font-medium text-white"
        >
          URL
        </label>
        <div className="flex">
          <Input
            value={image}
            setValue={setImage}
            event={setValue}
            placeholder="https://ltrbxd.com/image.jpg"
          />
          <Button event={removeValue} text="Delete Image" />
        </div>
      </div>
      <Alert alert={error.bool} text={error.text} />
      <Footer />
    </div>
  );
};

ReactDOM.createRoot(document.getElementById("root")!).render(<App />);
