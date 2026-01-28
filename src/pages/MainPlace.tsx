function MainPlace() {
  return (
    <div
      style={{
        maxWidth: 900,
        margin: "0 auto",
        background: "#fff",
        padding: 30,
        borderRadius: 16,
        boxShadow: "0 10px 30px rgba(0,0,0,0.15)",
      }}
    >
      <h1 style={{ marginBottom: 20 }}>
        Главная достопримечательность Киева
      </h1>

      <img
        src="https://upload.wikimedia.org/wikipedia/commons/7/7c/Saint_Sophia_Cathedral_in_Kyiv.jpg"
        style={{
          width: "100%",
          borderRadius: 12,
          marginBottom: 20,
        }}
      />

      <p style={{ fontSize: 18, lineHeight: 1.6 }}>
        Софийский собор — один из самых известных исторических памятников Киева,
        объект Всемирного наследия ЮНЕСКО. Собор был основан в XI веке и является
        символом духовного и культурного наследия Украины.
      </p>
    </div>
  );
}

export default MainPlace;
