import PageHeader from "../../components/PageHeader";
import SocialIcons from "../../components/SocialIcons";
import ContactInfo from "../../components/ContactInfo";
import Form from "../../components/Form";

const Contact = ({ name, email, location }) => {
  return (
    <section className="contact">
      <div className="container contact-intro">
        <PageHeader title="Contact" description="Get in touch" />
      </div>
      <div className="contactWrap container" style={{ marginBottom: '40px' }}>
        <div className="row">
        <div className="col-12 col-lg-6">
              <Form />
            </div>
          <div className="col-12 col-lg-6">
            <ContactInfo name={name} location={location} email={email} />
          </div>
        </div>
      </div>
      <SocialIcons />
    </section>
  );
};

export default Contact;
