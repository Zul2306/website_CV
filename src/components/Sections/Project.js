import React from "react";
import styles from "./Project.module.css";
import Button from "../UI/Button";
import Card from "../UI/Card";

// Data project
const projects = [
  {
    title: "SIDINAF",
    desc: "Sistem Informasi Difanar Frozen Food adalah aplikasi yang membantu dalam pengelolaan dan pencatatan data masyarakat secara terstruktur. Sistem ini dirancang untuk mempermudah proses administrasi serta memastikan data tersimpan dengan rapi dan mudah diakses. Dengan adanya digitalisasi, manajemen data menjadi lebih efisien, transparan, dan dapat mendukung pengambilan keputusan.",
  },
  {
    title: "TOKO RITA",
    desc: "Aplikasi toko online sederhana yang dirancang untuk mempermudah pemilik usaha dalam mengelola produk. Sistem ini menyediakan fitur pengelolaan stok, harga, dan kategori produk secara praktis. Selain itu, aplikasi juga mendukung pencatatan transaksi sehingga proses jual beli lebih efisien dan terorganisir.",
  },
];


// Komponen render project card
const renderProject = (project, index) => (
  <Card key={index} variant="outlined" size="medium">
    <h3 style={{ textAlign: "center" }}>{project.title}</h3>
    <p style={{ textAlign: "justify", margin: "10px 0" }}>{project.desc}</p>
    <div
      style={{ display: "flex", justifyContent: "center", marginTop: "10px" }}
    >
      <Button>Detail</Button>
    </div>
  </Card>
);

// Komponen utama
const Projects = () => (
  <section id="projects" className={styles.projects}>
    <Card variant="outlined" size="large">
      <h2 style={{ textAlign: "center" }}>Projects</h2>
      <div className={styles.grid}>{projects.map(renderProject)}</div>
    </Card>
  </section>
);

export default Projects;
