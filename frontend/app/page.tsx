export default function Home() {
  return (
    <div className="main-container">
      <div className="container">

        {/* Judul */}
        <div className="text-center text-white mb-5">
          <h1 className="fw-bold" style={{ fontSize: "3rem" }}>
            🌈 Mood Tracker
          </h1>
          <p style={{ fontSize: "1.2rem" }}>Track your daily emotions</p>
        </div>

        {/* Card Info */}
        <div className="row justify-content-center">
          <div className="col-md-8">
            <div className="card shadow-lg">
              <div className="card-body p-5 text-center">
                <h2 className="mb-4 fw-semibold">Project Info</h2>

                <p><strong>Nama:</strong> Jessica Winola</p>
                <p><strong>NIM:</strong> 535240026</p>
                <p><strong>Topik:</strong> Daily Mood Tracker</p>

                {/* Tombol Navigasi */}
                <div className="mt-4">
                  <a href="/moods" className="btn btn-primary btn-lg me-2 mb-2">
                    My Moods
                  </a>

                  <a
                    href="/moods-add"
                    className="btn btn-success btn-lg me-2 mb-2"
                  >
                    Add Mood
                  </a>

                  <a href="/explore" className="btn btn-info btn-lg mb-2">
                    Explore Quotes
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 3 Card Fitur */}
        <div className="row mt-5">

          <div className="col-md-4 mb-3">
            <div className="card text-center mood-card">
              <div className="card-body">
                <div style={{ fontSize: "3rem" }}>😊</div>
                <h5 className="fw-bold mt-2">Track</h5>
                <p>Catat mood setiap hari</p>
              </div>
            </div>
          </div>

          <div className="col-md-4 mb-3">
            <div className="card text-center mood-card">
              <div className="card-body">
                <div style={{ fontSize: "3rem" }}>📊</div>
                <h5 className="fw-bold mt-2">Analyze</h5>
                <p>Lihat pola emosi kamu</p>
              </div>
            </div>
          </div>

          <div className="col-md-4 mb-3">
            <div className="card text-center mood-card">
              <div className="card-body">
                <div style={{ fontSize: "3rem" }}>💭</div>
                <h5 className="fw-bold mt-2">Reflect</h5>
                <p>Tulis refleksi harian</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
