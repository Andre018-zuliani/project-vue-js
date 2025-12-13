<template>
  <div class="container py-3">
    <header class="app-header mb-3">
      <div class="d-flex justify-content-between align-items-center">
        <div>
          <div class="brand-title">Participant Database</div>
          <div class="text-muted">
            Upload CSV — urutkan & export PDF (privacy preserved)
          </div>
        </div>
        <div class="text-end">
          <small class="text-muted"
            >Total shown: {{ displayed.length }} (max {{ limit }})</small
          >
        </div>
      </div>
    </header>

    <div class="card table-wrapper mb-4">
      <div class="card-body">
        <div class="row g-2 mb-3 align-items-center controls">
          <div class="col-md-6 d-flex gap-2">
            <label class="file-input-label btn btn-outline-secondary">
              <input
                type="file"
                accept=".csv"
                class="form-control d-none"
                @change="onFileChange"
              />
              <i class="bi bi-upload"></i> Choose CSV
            </label>
            <button class="btn btn-outline-primary" @click="loadDefaultCSV">
              Load default CSV
            </button>
            <button
              class="btn btn-success"
              :disabled="!participants.length"
              @click="exportPDF"
            >
              Export PDF
            </button>
          </div>

          <div class="col-md-4 ms-auto d-flex">
            <input
              v-model="search"
              @input="applyFilter"
              class="form-control"
              placeholder="Search name / status / progress..."
            />
          </div>
        </div>

        <div class="table-responsive">
          <table class="table table-hover align-middle mb-0">
            <thead class="table-head">
              <tr>
                <th style="width: 96px">Rank</th>
                <th>Nama</th>
                <th>Status</th>
                <th style="width: 120px; text-align: center">Progres</th>
                <th style="width: 140px">Live Session</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="p in displayed" :key="p.__uid">
                <td>
                  <div class="d-flex align-items-center gap-2">
                    <span
                      v-if="p.Rank <= 3"
                      :class="['medal', medalClass(p.Rank)]"
                      :title="medalTitle(p.Rank)"
                    ></span>
                    <span class="rank-number">{{ p.Rank }}</span>
                  </div>
                </td>
                <td class="fw-semibold">{{ p.Nama }}</td>
                <td class="text-capitalize text-muted">{{ p.Status }}</td>
                <td class="text-center">{{ formatProgress(p) }}</td>
                <td>{{ p["Live Session"] || p.LiveSession || "0x" }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>

    <footer class="app-footer">
      <div>
        © {{ new Date().getFullYear() }} — Participant Database • Data privacy
        preserved
      </div>
    </footer>
  </div>
</template>

<script>
import { parse } from "papaparse";
import jsPDF from "jspdf";
import "jspdf-autotable";

export default {
  name: "ParticipantTable",
  data() {
    return {
      participants: [],
      search: "",
      limit: 63,
      filtered: [],
    };
  },
  computed: {
    displayed() {
      const arr = (
        this.filtered.length ? this.filtered : this.participants
      ).map((o, i) => {
        const copy = { ...o, __uid: i + "-" + (o.Nama || "").slice(0, 6) };
        if (copy.Progres === undefined || copy.Progres === null) {
          const raw = copy.progres || copy.ProgresText || "";
          copy.Progres = parseFloat(String(raw).replace(/[^0-9.-]+/g, "")) || 0;
          copy.ProgresText = String(raw).trim() || copy.Progres + "%";
        } else {
          copy.Progres = Number(copy.Progres);
          copy.ProgresText = String(o.ProgresText || copy.Progres + "%");
        }
        return copy;
      });
      arr.sort((a, b) => (b.Progres || 0) - (a.Progres || 0));
      return arr.slice(0, this.limit).map((p, i) => ({ ...p, Rank: i + 1 }));
    },
  },
  methods: {
    medalClass(rank) {
      if (rank === 1) return "gold";
      if (rank === 2) return "silver";
      if (rank === 3) return "bronze";
      return "";
    },
    medalTitle(rank) {
      if (rank === 1) return "Gold — 1st";
      if (rank === 2) return "Silver — 2nd";
      if (rank === 3) return "Bronze — 3rd";
      return "";
    },
    formatProgress(p) {
      return p.ProgresText ? p.ProgresText : String(p.Progres) + "%";
    },
    onFileChange(e) {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      parse(file, {
        header: true,
        skipEmptyLines: true,
        complete: (results) => {
          this.participants = this.cleanData(results.data || []);
          this.filtered = [];
        },
        error: (err) => {
          console.error(err);
          alert("Gagal membaca CSV: " + err.message);
        },
      });
    },
    cleanData(rows) {
      return (rows || [])
        .map((r) => {
          const Nama = (r.Nama || r.name || r.Name || "").toString().trim();
          const Status =
            (r.Status || r.status || "").toString().trim() || "Masih Belajar";
          const live = (r["Live Session"] || r["LiveSession"] || r.live || "0x")
            .toString()
            .trim();
          const rawProg = (r.Progres || r.progres || r.Progress || "")
            .toString()
            .trim();
          const pct = parseFloat(rawProg.replace(/[^0-9.-]+/g, "")) || 0;
          return {
            Nama,
            Status,
            "Live Session": live || "0x",
            Progres: pct,
            ProgresText: rawProg || pct + "%",
          };
        })
        .filter((p) => p.Nama);
    },
    async loadDefaultCSV() {
      try {
        const res = await fetch("/data/participants.csv");
        if (!res.ok)
          throw new Error(
            "Default CSV tidak ditemukan di /public/data/participants.csv"
          );
        const text = await res.text();
        parse(text, {
          header: true,
          skipEmptyLines: true,
          complete: (r) => {
            this.participants = this.cleanData(r.data || []);
            this.filtered = [];
          },
          error: (err) => {
            console.error(err);
            alert("Gagal parse CSV default: " + err.message);
          },
        });
      } catch (err) {
        alert(err.message);
      }
    },
    applyFilter() {
      const q = (this.search || "").trim().toLowerCase();
      if (!q) {
        this.filtered = [];
        return;
      }
      this.filtered = (this.participants || []).filter((p) => {
        return [p.Nama, p.Status, String(p.ProgresText || p.Progres)]
          .join(" ")
          .toLowerCase()
          .includes(q);
      });
    },
    async exportPDF() {
      const rows = this.displayed
        .slice(0, this.limit)
        .map((p) => [
          p.Rank,
          p.Nama,
          p.Status,
          p.ProgresText || p.Progres + "%",
          p["Live Session"] || "0x",
        ]);

      if (!rows.length) {
        return alert("Tidak ada data untuk diekspor.");
      }

      try {
        const doc = new jsPDF({ unit: "pt", format: "a4" });
        doc.setFontSize(14);
        doc.text(
          "Daftar Peserta (Publik) — Tanpa Email & Nomor Telepon",
          40,
          40
        );

        // pastikan plugin autoTable ter-attach; jika belum, import dinamis
        if (typeof doc.autoTable !== "function") {
          await import("jspdf-autotable");
        }

        doc.autoTable({
          head: [["No", "Nama", "Status", "Progres", "Live Session"]],
          body: rows,
          startY: 60,
          styles: { fontSize: 10 },
          headStyles: { fillColor: [47, 158, 68], halign: "center" },
          didDrawPage: (data) => {
            const page = doc.getNumberOfPages();
            doc.setFontSize(9);
            doc.text(
              `Generated: ${new Date().toLocaleString()}`,
              data.settings.margin.left,
              doc.internal.pageSize.height - 30
            );
            doc.text(
              `Page ${page}`,
              doc.internal.pageSize.width - 60,
              doc.internal.pageSize.height - 30
            );
          },
        });

        doc.save("participants_public_top" + rows.length + ".pdf");
      } catch (err) {
        console.error("Export PDF error:", err);
        // fallback: buat PDF sederhana tanpa autoTable
        try {
          const doc2 = new jsPDF({ unit: "pt", format: "a4" });
          doc2.setFontSize(12);
          doc2.text("Daftar Peserta (Publik) — (simple export)", 40, 40);
          let y = 60;
          rows.forEach((r) => {
            const line = `${r[0]}. ${r[1]} — ${r[2]} — ${r[3]}`;
            doc2.text(line, 40, y);
            y += 14;
            if (y > 760) {
              doc2.addPage();
              y = 60;
            }
          });
          doc2.save("participants_public_simple_" + rows.length + ".pdf");
        } catch (err2) {
          console.error("Fallback export failed:", err2);
          alert("Gagal mengekspor PDF. Periksa console untuk detail.");
        }
      }
    },
  },
  mounted() {
    // load default if present
    this.loadDefaultCSV();
  },
};
</script>

<style scoped>
/* small component-specific tweaks */
.controls .btn {
  min-width: 140px;
}
.table-head {
  background: linear-gradient(90deg, #2f9e44, #23a455);
  color: #fff;
}
.table tbody tr {
  background: #fff;
}

/* Medal / rank styles */
.medal {
  display: inline-block;
  width: 28px;
  height: 28px;
  border-radius: 50%;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.12);
}
.medal.gold {
  background: linear-gradient(180deg, #ffd700, #e6b800);
  border: 1px solid #d4a800;
}
.medal.silver {
  background: linear-gradient(180deg, #c0c0c0, #9e9e9e);
  border: 1px solid #8f8f8f;
}
.medal.bronze {
  background: linear-gradient(180deg, #cd7f32, #a85c2a);
  border: 1px solid #8f4e20;
}

.rank-number {
  font-weight: 700;
  color: #222;
  font-size: 14px;
}

/* enhance table visuals */
.table-wrapper {
  background: #fff;
  border-radius: 10px;
  padding: 12px;
  box-shadow: 0 8px 24px rgba(16, 24, 40, 0.06);
}
.brand-title {
  font-weight: 700;
  font-size: 28px;
  color: #1f2937;
}
.app-header {
  padding: 20px 0;
}
.app-footer {
  margin-top: 24px;
  text-align: center;
  color: #6c757d;
}
</style>
