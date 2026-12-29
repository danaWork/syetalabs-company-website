import "server-only";
import { Document, Image, Page, renderToBuffer, StyleSheet, Text, View } from "@react-pdf/renderer";
import { LOGO } from "./logo";
import type { CvContent, CvFacts } from "./text";

const s = StyleSheet.create({
  page: { fontFamily: "Helvetica", fontSize: 10.5, lineHeight: 1.5, color: "#0b2229", paddingTop: 40, paddingBottom: 64 },
  band: { marginTop: -40, backgroundColor: "#0f2e36", color: "#ffffff", paddingHorizontal: 44, paddingTop: 30, paddingBottom: 28 },
  bandTop: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 26 },
  logo: { width: 94, height: 31 },
  ref: { fontSize: 9, color: "#b5c5c8" },
  name: { fontFamily: "Helvetica-Bold", fontSize: 27, lineHeight: 1.15 },
  headline: { fontSize: 14, color: "#2bc16b", marginTop: 5, lineHeight: 1.3 },
  facts: { flexDirection: "row", borderBottomWidth: 1, borderColor: "#d9e3e2", marginHorizontal: 44, paddingVertical: 16 },
  fact: { flex: 1, paddingRight: 10 },
  factLabel: { fontSize: 8.5, color: "#46595e" },
  factValue: { fontFamily: "Helvetica-Bold", fontSize: 10.5 },
  body: { paddingHorizontal: 44 },
  h2: { fontFamily: "Helvetica-Bold", fontSize: 12.5, marginTop: 20, marginBottom: 7 },
  skills: { flexDirection: "row", flexWrap: "wrap" },
  skill: { backgroundColor: "#eef4f3", borderRadius: 3, paddingHorizontal: 8, paddingVertical: 3, marginRight: 6, marginBottom: 6, fontSize: 9.5 },
  job: { marginBottom: 11 },
  jobTop: { flexDirection: "row", justifyContent: "space-between" },
  jobTitle: { fontFamily: "Helvetica-Bold", flex: 1, paddingRight: 12 },
  jobDates: { color: "#46595e", fontSize: 9.5 },
  company: { color: "#46595e", marginBottom: 3 },
  item: { flexDirection: "row", marginBottom: 2.5 },
  dash: { width: 14, color: "#15803d" },
  itemText: { flex: 1 },
  footer: { position: "absolute", bottom: 24, left: 44, right: 44, borderTopWidth: 1, borderColor: "#d9e3e2", paddingTop: 9, flexDirection: "row", justifyContent: "space-between", fontSize: 9, color: "#46595e" },
});

function CvPdf({ facts: f, cv }: { facts: CvFacts; cv: CvContent }) {
  // Details the person hasn't confirmed yet are left out.
  const facts = [
    ["Level", f.level],
    ["Experience", `${f.years} ${f.years === 1 ? "year" : "years"}`],
    ["English", f.english],
    ["Available", f.availability],
    ["Hours", f.hours ? `${f.hours} a week` : ""],
  ].filter(([, value]) => value);
  return (
    <Document title={`${f.name}, ${cv.headline}`} author="Syeta Labs">
      <Page size="A4" style={s.page}>
        <View style={s.band}>
          <View style={s.bandTop}>
            {/* eslint-disable-next-line jsx-a11y/alt-text */}
            <Image src={LOGO} style={s.logo} />
            <Text style={s.ref}>Profile {f.ref}</Text>
          </View>
          <Text style={s.name}>{f.name}</Text>
          <Text style={s.headline}>{cv.headline}</Text>
        </View>
        <View style={s.facts}>
          {facts.map(([label, value]) => (
            <View key={label} style={s.fact}>
              <Text style={s.factLabel}>{label}</Text>
              <Text style={s.factValue}>{value}</Text>
            </View>
          ))}
        </View>
        <View style={s.body}>
          <Text style={s.h2}>Summary</Text>
          <Text>{cv.summary}</Text>
          <Text style={s.h2}>Skills</Text>
          <View style={s.skills}>
            {cv.skills.map((k) => (
              <Text key={k} style={s.skill}>{k}</Text>
            ))}
          </View>
          {cv.experience.length > 0 && <Text style={s.h2} minPresenceAhead={60}>Experience</Text>}
          {cv.experience.map((j, i) => (
            <View key={i} style={s.job}>
              <View style={s.jobTop} minPresenceAhead={40}>
                <Text style={s.jobTitle}>{j.title || j.company}</Text>
                <Text style={s.jobDates}>{j.dates}</Text>
              </View>
              {j.title && j.company ? <Text style={s.company}>{j.company}</Text> : null}
              {j.points.map((t, k) => (
                <View key={k} style={s.item} wrap={false}>
                  <Text style={s.dash}>–</Text>
                  <Text style={s.itemText}>{t}</Text>
                </View>
              ))}
            </View>
          ))}
          {cv.education.length > 0 && <Text style={s.h2} minPresenceAhead={30}>Education</Text>}
          {cv.education.map((t, i) => (
            <Text key={i}>{t}</Text>
          ))}
        </View>
        <View style={s.footer} fixed>
          <Text>To interview {f.name}, email contact@syetalabs.org and quote {f.ref}</Text>
          <Text>syetalabs.org</Text>
        </View>
      </Page>
    </Document>
  );
}

export const renderCvPdf = (facts: CvFacts, cv: CvContent) => renderToBuffer(<CvPdf facts={facts} cv={cv} />);
