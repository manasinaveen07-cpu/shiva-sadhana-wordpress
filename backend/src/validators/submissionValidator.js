import { SUBMISSION_TYPES } from '../config/constants.js';
import { cleanText, cleanInt, isValidEmail, isValidPhone, isValidIsoDate } from '../utils/sanitizer.js';
import { calculateShraddhaTotal } from '../services/pricingService.js';

export function validateSubmission(body = {}, { rates, productResolver } = {}) {
  const formType = cleanText(body.submission_type);
  if (!SUBMISSION_TYPES.includes(formType)) {
    return {
      ok: false,
      status: 400,
      message: 'Unknown form type.',
      fields: { submission_type: 'Unknown form type.' },
    };
  }

  const errors = {};
  const fullName = cleanText(body.full_name);
  const phone = cleanText(body.phone);
  const email = cleanText(body.email);

  if (!fullName) errors.full_name = 'Full Name is required.';
  if (!phone || !isValidPhone(phone)) errors.phone = 'Please provide a valid phone number.';
  if (!email || !isValidEmail(email)) errors.email = 'Please provide a valid email address.';

  let payload = {};
  let calculatedTotal = 0;

  switch (formType) {
    case 'product_enquiry': {
      const productId = cleanInt(body.product_id, 0);
      const product = productId && productResolver ? productResolver(productId) : null;
      const productName = product?.name || cleanText(body.product_name_fallback) || 'General Store Product';
      const deliveryAddress = cleanText(body.delivery_address);
      const quantity = cleanInt(body.quantity, 0);
      const couponCode = cleanText(body.coupon_code).toUpperCase();

      if (!deliveryAddress) errors.delivery_address = 'Delivery Address is required.';
      if (quantity < 1) errors.quantity = 'Quantity must be at least 1.';

      payload = {
        product_id: productId,
        product_name: productName,
        delivery_address: deliveryAddress,
        quantity,
        coupon_code: couponCode,
      };
      break;
    }

    case 'travel_enquiry': {
      const packageName = cleanText(body.package_name) || 'General Travel Enquiry';
      const nationality = cleanText(body.nationality);
      const travelDates = cleanText(body.travel_dates);
      const travelersCount = cleanInt(body.travelers_count, 0);
      const couponCode = cleanText(body.coupon_code).toUpperCase();

      if (!nationality) errors.nationality = 'Nationality is required.';
      if (!travelDates) errors.travel_dates = 'Tentative travel dates are required.';
      if (travelersCount < 1) errors.travelers_count = 'Number of travelers must be at least 1.';

      payload = {
        package_name: packageName,
        nationality,
        travel_dates: travelDates,
        travelers_count: travelersCount,
        coupon_code: couponCode,
      };
      break;
    }

    case 'shraddha_kriya': {
      const cityState = cleanText(body.city_state);
      const deceasedName = cleanText(body.deceased_name);
      const relation = cleanText(body.relation);
      const gotra = cleanText(body.gotra);
      const dateOfDemise = cleanText(body.date_of_demise);
      const tithiNakshatra = cleanText(body.tithi_nakshatra);
      const preferredDate = cleanText(body.preferred_date);
      const foodChoice = cleanText(body.food_arrangement) || 'no';
      const otherDetail = cleanText(body.other_service_detail);
      const additionalNotes = cleanText(body.additional_notes);
      const services = Array.isArray(body.services) ? body.services.map(cleanText).filter(Boolean) : [];

      if (!cityState) errors.city_state = 'City & State is required.';
      if (!deceasedName) errors.deceased_name = 'Name of the Deceased is required.';
      if (!relation) errors.relation = 'Relation with you is required.';
      if (!dateOfDemise) errors.date_of_demise = 'Date of Demise is required.';
      if (!preferredDate) errors.preferred_date = 'Preferred Date for Kriya is required.';
      if (services.length === 0) errors.services = 'Please select at least one Shraddha Kriya service.';
      if (services.includes('other') && !otherDetail) {
        errors.other_service_detail = 'Please specify the other service requested.';
      }

      const calc = calculateShraddhaTotal({
        services,
        otherServiceDetail: otherDetail,
        foodArrangement: foodChoice,
        rates,
      });

      if (services.length > 0 && calc.selectedBreakdown.length === 0) {
        errors.services = 'Please select at least one valid Shraddha Kriya service.';
      }

      calculatedTotal = calc.calculatedTotal;
      const foodLabels = {
        yes_traditional_bhojan: 'Yes – Traditional Brahmin Bhojan',
        no: 'No',
        family_only: 'Only Bhojan for family attending',
      };

      payload = {
        city_state: cityState,
        deceased_name: deceasedName,
        relation,
        gotra,
        date_of_demise: dateOfDemise,
        tithi_nakshatra: tithiNakshatra,
        selected_services: calc.selectedBreakdown,
        other_service: otherDetail,
        preferred_date: preferredDate,
        food_arrangement: foodLabels[foodChoice] || 'No',
        additional_notes: additionalNotes,
        calculated_total: calculatedTotal,
      };
      break;
    }

    case 'accommodation': {
      const roomCategory = cleanText(body.room_category) || 'Any Available Room Category';
      const checkIn = cleanText(body.check_in_date);
      const checkOut = cleanText(body.check_out_date);
      const adultsCount = cleanInt(body.adults_count, 0);
      const childrenCount = cleanInt(body.children_count, 0);
      const foodPreference = body.food_preference ? 'Yes – Satvik Food Requested' : 'No';
      const specialRequests = cleanText(body.special_requests);

      if (!isValidIsoDate(checkIn)) errors.check_in_date = 'Please select a valid check-in date.';
      if (!isValidIsoDate(checkOut)) errors.check_out_date = 'Please select a valid check-out date.';
      if (!errors.check_in_date && !errors.check_out_date && checkOut <= checkIn) {
        errors.check_out_date = 'Check-out date must be after check-in date.';
      }
      if (adultsCount < 1) errors.adults_count = 'At least 1 adult is required.';

      payload = {
        room_category: roomCategory,
        check_in_date: checkIn,
        check_out_date: checkOut,
        adults_count: adultsCount,
        children_count: childrenCount,
        food_preference: foodPreference,
        special_requests: specialRequests,
      };
      break;
    }

    case 'sadhana_squad': {
      const cityCountry = cleanText(body.city_country);
      const instagramHandle = cleanText(body.instagram_handle);
      const youtubeUrl = cleanText(body.youtube_url);
      const otherPlatforms = cleanText(body.other_platforms);
      const otherCategoryDetail = cleanText(body.other_category_detail);
      const additionalMessage = cleanText(body.additional_message);
      const categories = Array.isArray(body.content_categories)
        ? body.content_categories.map(cleanText).filter(Boolean)
        : [];

      if (!cityCountry) errors.city_country = 'City & Country is required.';
      if (categories.length === 0) errors.content_categories = 'Please select at least one content category.';
      if (categories.includes('Other') && !otherCategoryDetail) {
        errors.other_category_detail = 'Please specify the other content category.';
      }

      payload = {
        city_country: cityCountry,
        instagram_handle: instagramHandle,
        youtube_url: youtubeUrl,
        other_platforms: otherPlatforms,
        content_categories: categories,
        other_category_detail: otherCategoryDetail,
        additional_message: additionalMessage,
      };
      break;
    }

    case 'retreat_enquiry': {
      payload = {
        preferred_dates: cleanText(body.preferred_dates),
        retreat_notes: cleanText(body.retreat_notes),
      };
      break;
    }
  }

  if (Object.keys(errors).length > 0) {
    return {
      ok: false,
      status: 400,
      message: 'Please correct the highlighted fields and try again.',
      fields: errors,
    };
  }

  return {
    ok: true,
    data: {
      submissionType: formType,
      fullName,
      phone,
      email,
      calculatedTotal,
      payload,
    },
  };
}

export function validateOrder(body = {}) {
  const errors = {};
  const customerName = cleanText(body.customer_name);
  const customerEmail = cleanText(body.customer_email);
  const customerPhone = cleanText(body.customer_phone);
  const shippingAddress = cleanText(body.shipping_address);
  const items = Array.isArray(body.items) ? body.items : [];

  if (!customerName) errors.customer_name = 'Full Name is required.';
  if (!customerEmail || !isValidEmail(customerEmail)) errors.customer_email = 'Please provide a valid email address.';
  if (!customerPhone || !isValidPhone(customerPhone)) errors.customer_phone = 'Please provide a valid phone number.';
  if (!shippingAddress) errors.shipping_address = 'Shipping Address is required.';
  if (items.length === 0) errors.items = 'Your cart is empty.';

  if (Object.keys(errors).length > 0) {
    return {
      ok: false,
      status: 400,
      message: 'Please correct the highlighted checkout fields.',
      fields: errors,
    };
  }

  return {
    ok: true,
    data: {
      customerName,
      customerEmail,
      customerPhone,
      shippingAddress,
      couponCode: cleanText(body.coupon_code).toUpperCase(),
      items,
    },
  };
}
