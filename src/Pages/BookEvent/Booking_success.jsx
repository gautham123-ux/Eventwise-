import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { PDFDownloadLink, Page, Text, View, Document, StyleSheet, Image } from '@react-pdf/renderer';
import './BookEvent.css';

const styles = StyleSheet.create({
  page: {
    flexDirection: 'row',
    backgroundColor: '#E4E4E4'
  },
  section: {
    margin: 10,
    padding: 10,
    flexGrow: 1
  },
  header: {
    fontSize: 24,
    marginBottom: 10,
    textAlign: 'center',
    textDecoration: 'underline',
  },
  dataContainer: {
    marginBottom: 10,
  },
  dataLabel: {
    fontWeight: 'bold',
    marginBottom: 5,
  },
  dataValue: {
    marginBottom: 10,
  }
});

const Booking_success = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const status = searchParams.get('status');
  const [data, setData] = useState(null);

  // Get data from URL and parse JSON
  const rawData = searchParams.get('data'); // Retrieve the raw data string from the URL
  useEffect(() => {
    // Redirect logic after a certain time if needed
    const timerId = setTimeout(() => {
      if (status === "201") {
        navigate('/');
      } else {
        navigate('/user/events');
      }
    }, 10000);

    return () => clearTimeout(timerId);
  }, [navigate, status]);
  useEffect(() => {
    // Parse JSON if data exists
    if (rawData) {
      const parsedData = JSON.parse(decodeURIComponent(rawData));
      setData(parsedData.booking);
    }
  }, [rawData]);
  console.log(data)
  const MyDocument = () => (
    <Document>
      {/* <Page size="A4" style={styles.page}>
        <View style={styles.section}>
          <Text style={styles.header}>Event Details</Text>

          <View style={styles.dataContainer}>
            <Text style={styles.dataLabel}>Event Name:</Text>
            <Text style={styles.dataValue}>{data.event_details.event_name}</Text>
          </View>

          <View style={styles.dataContainer}>
            <Text style={styles.dataLabel}>Event Time:</Text>
            <Text style={styles.dataValue}>{new Date(data.event_details.event_time).toLocaleString()}</Text>
          </View>

          <View style={styles.dataContainer}>
            <Text style={styles.dataLabel}>Venue:</Text>
            <Text style={styles.dataValue}>{data.event_details.venue}</Text>
          </View>

          <View style={styles.dataContainer}>
            <Text style={styles.dataLabel}>Number of Tickets:</Text>
            <Text style={styles.dataValue}>{data.num_tickets}</Text>
          </View>

          <View style={styles.dataContainer}>
            <Text style={styles.dataLabel}>Username:</Text>
            <Text style={styles.dataValue}>{data.username}</Text>
          </View>
        </View>
      </Page> */}
    </Document>
  );

  return (
    <div className='container-fluid my-5 mx-auto' style={{ fontFamily: "Rubik" }}>

      {status === "201" ? (
        <div className="row d-flex flex-row justify-content-center text-center">
          <img className="bookingconfrm" src="https://cdn.dribbble.com/users/147386/screenshots/5315437/media/64a3a80eb03d6fe459abd7e7c1d889f9.gif" width={20} alt="" />
          <h5>Booking Confirmed for {sessionStorage.getItem('user')}!</h5>
          <PDFDownloadLink document={<MyDocument />} fileName="booking_success.pdf">
            {({ blob, url, loading, error }) => (loading ? 'Loading document...' : 'Download PDF')}
          </PDFDownloadLink>
        </div>
      ) : (
        <div className="row d-flex flex-row justify-content-center text-center">
          <img className="bookingconfrm" src="" width={20} alt="image placeholder" />
          <h5>Appointment Failed for {sessionStorage.getItem('user')}!</h5>
        </div>
      )}
    </div>
  );
}

export default Booking_success;
