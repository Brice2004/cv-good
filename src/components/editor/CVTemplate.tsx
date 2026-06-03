"use client";

import { Document, Page, Text, View, StyleSheet } from "@react-pdf/renderer";

const styles = StyleSheet.create({
  page: { fontFamily: "Helvetica", flexDirection: "column", padding: 40, fontSize: 12, backgroundColor: "#fff", paddingBottom: 60 },
  header: { marginBottom: 20, borderBottom: "2px solid #2563eb", paddingBottom: 10 },
  name: { fontSize: 24, fontWeight: "bold", color: "#1a1a1a", marginBottom: 4 },
  title: { fontSize: 14, color: "#2563eb", fontWeight: "bold", marginBottom: 10 },
  section: { marginTop: 20 },
  sectionTitle: { fontSize: 14, fontWeight: "bold", color: "#2563eb", borderBottom: "1px solid #e5e7eb", paddingBottom: 4, marginBottom: 10, textTransform: "uppercase" },
  entry: { marginBottom: 12 },
  entryHeader: { flexDirection: "row", justifyContent: "space-between", marginBottom: 4 },
  entryTitle: { fontWeight: "bold", fontSize: 13 },
  entryDate: { fontSize: 11, color: "#6b7280" },
  entryDesc: { fontSize: 11, color: "#4b5563", lineHeight: 1.5 },
  skills: { flexDirection: "row", flexWrap: "wrap", marginTop: 10 },
  skill: { backgroundColor: "#f3f4f6", paddingHorizontal: 8, paddingVertical: 4, borderRadius: 4, fontSize: 10, marginRight: 6, marginBottom: 6 },
  footer: {
    position: "absolute",
    bottom: 25,
    left: 40,
    right: 40,
    borderTop: "1px solid #e5e7eb",
    paddingTop: 8,
    textAlign: "center",
    fontSize: 8,
    color: "#9ca3af",
  }
});

export const CVTemplate = ({ data, isPremium = false }: { data: any; isPremium?: boolean }) => (
  <Document>
    <Page size="A4" style={styles.page}>
      <View style={styles.header}>
        <Text style={styles.name}>{data.personal.name || "Votre Nom"}</Text>
        <Text style={styles.title}>{data.personal.title || "Titre du Poste"}</Text>
        <Text style={styles.entryDesc}>{data.personal.email} • {data.personal.phone}</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Expérience Professionnelle</Text>
        {data.experiences && data.experiences.map((exp: any, idx: number) => (
          <View key={idx} style={styles.entry}>
            <View style={styles.entryHeader}>
              <Text style={styles.entryTitle}>{exp.position || "Poste"} @ {exp.company || "Entreprise"}</Text>
              <Text style={styles.entryDate}>{exp.date}</Text>
            </View>
            <Text style={styles.entryDesc}>{exp.desc}</Text>
          </View>
        ))}
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Études et Formations</Text>
        {data.education && data.education.map((edu: any, idx: number) => (
          <View key={idx} style={styles.entry}>
            <View style={styles.entryHeader}>
              <Text style={styles.entryTitle}>{edu.degree || "Diplôme"} @ {edu.school || "Établissement"}</Text>
              <Text style={styles.entryDate}>{edu.date}</Text>
            </View>
            {edu.desc ? <Text style={styles.entryDesc}>{edu.desc}</Text> : null}
          </View>
        ))}
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Compétences</Text>
        <View style={styles.skills}>
          {data.skills && data.skills.map((skill: string, idx: number) => (
            <Text key={idx} style={styles.skill}>{skill}</Text>
          ))}
        </View>
      </View>

      {!isPremium ? (
        <View style={styles.footer}>
          <Text>Créé gratuitement sur CvGood.com — Rédigez votre CV haut de gamme avec l'IA</Text>
        </View>
      ) : null}
    </Page>
  </Document>
);
