import kyiv1 from "../assets/photos/kyiv1.jpg";
import kyiv2 from "../assets/photos/kyiv2.jpg";
import kyiv3 from "../assets/photos/kyiv3.jpg";
import kyiv4 from "../assets/photos/kyiv4.jpg";

function Photos() {
  return (
    <div>
      <h2>Фотографии Киева</h2>

      <div className="photo-grid">
        <img src={kyiv1} alt="Киев 1" />
        <img src={kyiv2} alt="Киев 2" />
        <img src={kyiv3} alt="Киев 3" />
        <img src={kyiv4} alt="Киев 4" />
      </div>
    </div>
  );
}

export default Photos;

