import {
  Page,
  Text,
  View,
  Document,
  StyleSheet,
  Link,
} from "@react-pdf/renderer";
import { resumeData } from "../../data/resumeData.js";

const PRIMARY_COLOR = "#0f172a"; // Slate-900 (High contrast, ATS standard)
const SECONDARY_COLOR = "#334155"; // Slate-700
const ACCENT_COLOR = "#1d4ed8"; // Blue-700

// ATS-Compliant Styles
const styles = StyleSheet.create({
  page: {
    flexDirection: "column",
    backgroundColor: "#ffffff",
    paddingTop: 24,
    paddingBottom: 24,
    paddingHorizontal: 28,
    fontFamily: "Helvetica",
  },
  headerContainer: {
    flexDirection: "column",
    alignItems: "center",
    marginBottom: 8,
  },
  name: {
    fontSize: 20,
    fontWeight: "bold",
    color: PRIMARY_COLOR,
    marginBottom: 4,
    textTransform: "uppercase",
    letterSpacing: 1,
  },
  contactText: {
    fontSize: 8.5,
    color: SECONDARY_COLOR,
    textAlign: "center",
    marginBottom: 2,
    lineHeight: 1.3,
  },
  link: {
    color: ACCENT_COLOR,
    textDecoration: "none",
  },
  projectLink: {
    fontSize: 7.5,
    color: ACCENT_COLOR,
    textDecoration: "none",
  },
  projectLinkDivider: {
    fontSize: 7.5,
    color: SECONDARY_COLOR,
  },
  section: {
    marginBottom: 8,
  },
  sectionTitle: {
    fontSize: 10.5,
    fontWeight: "bold",
    color: PRIMARY_COLOR,
    borderBottomWidth: 1,
    borderBottomColor: PRIMARY_COLOR,
    paddingBottom: 2,
    marginBottom: 5,
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  summaryText: {
    fontSize: 8.5,
    color: SECONDARY_COLOR,
    lineHeight: 1.35,
    textAlign: "justify",
  },
  // Education & Experience Rows
  itemHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 1,
  },
  itemTitle: {
    fontSize: 9.5,
    fontWeight: "bold",
    color: PRIMARY_COLOR,
  },
  itemSubtitle: {
    fontSize: 8.5,
    color: SECONDARY_COLOR,
    fontStyle: "italic",
  },
  itemMeta: {
    fontSize: 8.5,
    color: SECONDARY_COLOR,
    textAlign: "right",
  },
  gradeText: {
    fontSize: 8.5,
    fontWeight: "bold",
    color: PRIMARY_COLOR,
    marginTop: 1,
  },
  coursework: {
    fontSize: 8.5,
    color: SECONDARY_COLOR,
    marginTop: 1,
    lineHeight: 1.3,
  },
  boldText: {
    fontWeight: "bold",
    color: PRIMARY_COLOR,
  },
  
  // Skills (Inline for reliable ATS stream parsing)
  skillsContainer: {
    flexDirection: "column",
    gap: 2,
  },
  skillItem: {
    fontSize: 8.5,
    color: SECONDARY_COLOR,
    lineHeight: 1.3,
  },

  // Projects
  projectItem: {
    marginBottom: 6,
  },
  techStack: {
    fontSize: 8.5,
    color: SECONDARY_COLOR,
    fontStyle: "italic",
    marginBottom: 2,
  },
  bulletPoint: {
    marginBottom: 1.5,
    paddingLeft: 8,
  },
  bulletText: {
    fontSize: 8.5,
    color: SECONDARY_COLOR,
    lineHeight: 1.3,
  }
});

const Bullet = ({ children }) => (
  <View style={styles.bulletPoint}>
    <Text style={styles.bulletText}>• {children}</Text>
  </View>
);

const MyDocument = () => {
  const {
    personalInfo,
    education,
    experience,
    skills,
    projects,
    certifications = resumeData.certificates || [],
    seminars = resumeData.workshops || [],
  } = resumeData;

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        
        {/* CONTACT HEADER */}
        <View style={styles.headerContainer}>
          <Text style={styles.name}>{personalInfo.name}</Text>
          <Text style={styles.contactText}>
            {personalInfo.location ? `${personalInfo.location}  •  ` : ""}
            <Link style={styles.link} href={`tel:${personalInfo.phone.replace(/\s+/g, '')}`}>{personalInfo.phone}</Link>
            {"  •  "}
            <Link style={styles.link} href={`mailto:${personalInfo.email}`}>{personalInfo.email}</Link>
          </Text>
          <Text style={styles.contactText}>
            <Link style={styles.link} href={personalInfo.portfolio}>Portfolio</Link>
            {"  •  "}
            <Link style={styles.link} href={personalInfo.linkedin}>LinkedIn</Link>
            {"  •  "}
            <Link style={styles.link} href={personalInfo.github}>GitHub</Link>
          </Text>
        </View>

        {/* SUMMARY */}
        {personalInfo.summary && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>SUMMARY</Text>
            <Text style={styles.summaryText}>{personalInfo.summary}</Text>
          </View>
        )}

        {/* EDUCATION */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>EDUCATION</Text>
          {education.map((edu, index) => (
            <View key={index} style={{ marginBottom: index !== education.length - 1 ? 5 : 0 }} wrap={false}>
              <View style={styles.itemHeader}>
                <Text style={styles.itemTitle}>{edu.schoolName}</Text>
                <Text style={styles.itemMeta}>{edu.location}</Text>
              </View>
              <View style={styles.itemHeader}>
                <Text style={styles.itemSubtitle}>
                  {edu.degree}
                  {edu.grade ? `  |  ${edu.grade}` : ""}
                </Text>
                <Text style={styles.itemMeta}>{edu.date}</Text>
              </View>
              {edu.coursework && (
                <Text style={styles.coursework}>
                  <Text style={styles.boldText}>Relevant Coursework: </Text>
                  {edu.coursework}
                </Text>
              )}
            </View>
          ))}
        </View>

        {/* TECHNICAL SKILLS */}
        <View style={styles.section} wrap={false}>
          <Text style={styles.sectionTitle}>TECHNICAL SKILLS</Text>
          <View style={styles.skillsContainer}>
            {skills.map((skill, index) => (
              <Text key={index} style={styles.skillItem}>
                <Text style={styles.boldText}>{skill.category}: </Text>
                {skill.list}
              </Text>
            ))}
          </View>
        </View>

        {/* WORK EXPERIENCE */}
        {experience && experience.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>WORK EXPERIENCE</Text>
            {experience.map((exp, index) => (
              <View key={index} style={styles.projectItem} wrap={false}>
                <View style={styles.itemHeader}>
                  <Text style={styles.itemTitle}>{exp.role}</Text>
                  <Text style={styles.itemMeta}>{exp.date}</Text>
                </View>
                <View style={styles.itemHeader}>
                  <Text style={styles.itemSubtitle}>{exp.company}</Text>
                  <Text style={styles.itemMeta}>{exp.location}</Text>
                </View>
                {(exp.github || exp.liveDemo) && (
                  <View style={[styles.itemHeader, { marginTop: 1, marginBottom: 2 }]}>
                    <View style={{ flexDirection: "row", gap: 4, alignItems: "center" }}>
                      {exp.github && (
                        <Link style={styles.projectLink} href={exp.github}>GitHub</Link>
                      )}
                      {exp.github && exp.liveDemo && <Text style={styles.projectLinkDivider}>|</Text>}
                      {exp.liveDemo && (
                        <Link style={styles.projectLink} href={exp.liveDemo}>Live Demo</Link>
                      )}
                    </View>
                  </View>
                )}
                {exp.techStack && (
                  <Text style={styles.techStack}>
                    <Text style={styles.boldText}>Technologies: </Text>{exp.techStack}
                  </Text>
                )}
                {exp.bullets.map((bullet, idx) => (
                  <Bullet key={idx}>{bullet}</Bullet>
                ))}
              </View>
            ))}
          </View>
        )}

        {/* PROJECTS */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>PROJECTS</Text>
          {projects.map((project, index) => (
            <View key={index} style={styles.projectItem} wrap={false}>
              <View style={styles.itemHeader}>
                <Text style={styles.itemTitle}>{project.name}</Text>
                <View style={{ flexDirection: "row", gap: 4, alignItems: "center" }}>
                  {project.github && (
                    <Link style={styles.projectLink} href={project.github}>GitHub</Link>
                  )}
                  {project.github && project.liveDemo && <Text style={styles.projectLinkDivider}>|</Text>}
                  {project.liveDemo && (
                    <Link style={styles.projectLink} href={project.liveDemo}>Live Demo</Link>
                  )}
                </View>
              </View>
              {project.techStack && (
                <Text style={styles.techStack}>
                  <Text style={styles.boldText}>Technologies: </Text>{project.techStack}
                </Text>
              )}
              {project.bullets.map((bullet, idx) => (
                <Bullet key={idx}>{bullet}</Bullet>
              ))}
            </View>
          ))}
        </View>

        {/* CERTIFICATIONS */}
        {certifications && certifications.length > 0 && (
          <View style={styles.section} wrap={false}>
            <Text style={styles.sectionTitle}>CERTIFICATIONS</Text>
            {certifications.map((item, index) => (
              <Bullet key={index}>
                {typeof item === "string" ? (
                  item
                ) : (
                  <>
                    <Text style={styles.boldText}>{item.title}</Text>
                    {item.issuer ? `  |  ${item.issuer}` : ""}
                  </>
                )}
              </Bullet>
            ))}
          </View>
        )}

        {/* WORKSHOPS & SEMINARS */}
        {seminars && seminars.length > 0 && (
          <View style={styles.section} wrap={false}>
            <Text style={styles.sectionTitle}>WORKSHOPS & SEMINARS</Text>
            {seminars.map((item, index) => (
              <Bullet key={index}>
                {typeof item === "string" ? (
                  item
                ) : (
                  <>
                    <Text style={styles.boldText}>{item.title}</Text>
                    {item.issuer ? `  |  ${item.issuer}` : ""}
                  </>
                )}
              </Bullet>
            ))}
          </View>
        )}
      </Page>
    </Document>
  );
};

export default MyDocument;
