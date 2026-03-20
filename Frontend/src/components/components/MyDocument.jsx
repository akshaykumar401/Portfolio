import {
  Page,
  Text,
  View,
  Document,
  StyleSheet,
  Link,
} from "@react-pdf/renderer";

// Create styles
const styles = StyleSheet.create({
  page: {
    flexDirection: "column",
    backgroundColor: "#fff",
  },
  header: {
    marginHorizontal: "auto",
    marginTop: 10,
    marginBottom: 0.5,
    padding: 10,
    height: 75,
    flexDirection: "row",
    justifyContent: "space-between",
    width: "96%",
  },
  name: {
    fontSize: 24,
    fontWeight: 700,
  },
  subtext: {
    fontSize: 12,
  },
  HRLine: {
    marginHorizontal: "auto",
    backgroundColor: "#000",
    height: 1,
    width: "85%",
  },
  sectionHeading: {
    fontSize: 16,
    fontWeight: 500,
    textTransform: "uppercase",
    marginLeft: 32,
  },
  educationSectionContainer: {
    flexDirection: "column",
    justifyContent: "space-between",
    height: "60",
    width: "85%",
    marginHorizontal: "auto",
    marginBottom: 10,
  },
  educationDetail: {
    flexDirection: "row",
    justifyContent: "space-around",
    height: 30,
    width: "100%",
  },
  schoolName: {
    fontSize: 12,
    fontWeight: 600,
  },
  bulletPoint: {
    fontSize: 12,
    fontWeight: 600,
    marginRight: 6,
  },
  educationSubtextHeading: {
    fontSize: 12,
    fontWeight: 600,
    fontStyle: "italic",
    marginLeft: 39,
  },
  educationSubtextdesc: {
    fontSize: 12,
    fontWeight: 400,
  },
  skillContainer: {
    flexDirection: "column",
    justifyContent: "flex-start",
    height: "120",
    width: "100%",
    marginBottom: 10,
  },
  skill: {
    marginTop: 5,
    flexDirection: "row",
    width: "90%",
    gap: 20,
    height: "auto",
    marginHorizontal: 16,
  },
  skillHeadingWidth: {
    width: "25%",
  },
  skillsDescriptionWidth: {
    width: "75%",
  },
});

// Create Document Component
const MyDocument = () => (
  <Document>
    <Page size="A4" style={styles.page}>
      {/* Head Section */}
      <View style={styles.header}>
        <View>
          <Text style={styles.name}>Akshay Kumar</Text>
          <Text style={styles.subtext}>Portfolio:
            <Link style={{color: 'black', textDecoration: 'none'}} href="https://akshay-kumar-two.vercel.app/">
              https://akshay-kumar-two.vercel.app/
            </Link>
          </Text>
          <Text style={styles.subtext}>
            Github:{" "}
            <Link style={{color: 'black', textDecoration: 'none'}} href="https://github.com/akshaykumar401">
              https://github.com/akshaykumar401
            </Link>
          </Text>
        </View>
        <View>
          <Text style={styles.subtext}>Email: akshaykumar835103@gmail.com</Text>
          <Text style={styles.subtext}>
            Phone:{" "}
            <Link style={{color: 'black', textDecoration: 'none'}} href="tel:+919546024788">
              +91 9546024788
            </Link>
          </Text>
          <Text style={styles.subtext}>
            LinkedIn:{" "}
            <Link style={{color: 'black', textDecoration: 'none'}} href="https://www.linkedin.com/in/akshay-kumar-2512b529a">
              www.linkedin.com/in/akshay-kumar-2512b529a
            </Link>
          </Text>
        </View>
      </View>

      {/* Education Section... */}
      <Text style={styles.sectionHeading}>Education</Text>
      {/* Horizontal Ruler View */}
      <View style={styles.HRLine} />
      <View style={styles.educationSectionContainer}>
        <View style={styles.educationDetail}>
          <Text style={styles.bulletPoint}>•</Text>
          <View>
            <Text style={styles.schoolName}>Sarala Birla University.</Text>
            <Text style={styles.subtext}>
              Bachelor of Technology in Computer Science and Engineering.
            </Text>
          </View>
          <View>
            <Text style={styles.subtext}>Ranchi, Jharkhand.</Text>
            <Text style={styles.subtext}>Aug 2023 - ..</Text>
          </View>
        </View>
        <Text style={styles.educationSubtextHeading}>
          Courses:{" "}
          <Text style={styles.educationSubtextdesc}>
            Operating Systems, Data Structures, Analysis Of Algorithms,
            Artificial Intelligence, Machine Learning, Networking, Databases
          </Text>
        </Text>
      </View>

      {/* Skills Summary Section... */}
      <Text style={styles.sectionHeading}>Skills Summary</Text>
      {/* Horizontal Ruler View */}
      <View style={styles.HRLine} />
      <View style={styles.skillContainer}>
        <View style={styles.skill}>
          <View style={styles.skillHeadingWidth}>
            <Text style={styles.educationSubtextHeading}>• Languages</Text>
          </View>
          <View style={styles.skillsDescriptionWidth}>
            <Text style={styles.educationSubtextdesc}>
              C, C++, Python, JavaScript, HTML, PHP, SQL
            </Text>
          </View>
        </View>
        <View style={styles.skill}>
          <View style={styles.skillHeadingWidth}>
            <Text style={styles.educationSubtextHeading}>• Frameworks</Text>
          </View>
          <View style={styles.skillsDescriptionWidth}>
            <Text style={styles.educationSubtextdesc}>
              Express, Flask, React, Tailwind CSS, React Native, Flutter, Node
              JS
            </Text>
          </View>
        </View>
        <View style={styles.skill}>
          <View style={styles.skillHeadingWidth}>
            <Text style={styles.educationSubtextHeading}>• Tools</Text>
          </View>
          <View style={styles.skillsDescriptionWidth}>
            <Text style={styles.educationSubtextdesc}>
              Git, GitHub, Postman, VS Code, Vim.
            </Text>
          </View>
        </View>
        <View style={styles.skill}>
          <View style={styles.skillHeadingWidth}>
            <Text style={styles.educationSubtextHeading}>• Extra Skills</Text>
          </View>
          <View style={styles.skillsDescriptionWidth}>
            <Text style={styles.educationSubtextdesc}>
              Data Structure and Algorithem.
            </Text>
          </View>
        </View>
        <View style={styles.skill}>
          <View style={styles.skillHeadingWidth}>
            <Text style={styles.educationSubtextHeading}>• Hobbies</Text>
          </View>
          <View style={styles.skillsDescriptionWidth}>
            <Text style={styles.educationSubtextdesc}>
              Coding Side Project, Game Devlopment, Learning New Language,
              Robotics.
            </Text>
          </View>
        </View>
        <View style={styles.skill}>
          <View style={styles.skillHeadingWidth}>
            <Text style={styles.educationSubtextHeading}>• Soft Skills</Text>
          </View>
          <View style={styles.skillsDescriptionWidth}>
            <Text style={styles.educationSubtextdesc}>
              Communication, Collabration & Teamwork, Problem Solving,
              Adaptability.
            </Text>
          </View>
        </View>
      </View>

      {/* Project Section... */}
      <Text style={styles.sectionHeading}>Projects</Text>
      {/* Horizontal Ruler View */}
      <View style={styles.HRLine} />
    </Page>
  </Document>
);

export default MyDocument;
