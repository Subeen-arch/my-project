import { expect } from "@playwright/test";

// Get API base URL
function getApiBaseUrl() {
  return (
    process.env.API_BASE_URL ||
    "https://thinking-tester-contact-list.herokuapp.com"
  ).replace(/\/+$/, "");
}

// Generate authorization headers
function getHeaders(accessToken) {
  return {
    "Content-Type": "application/json",
    Accept: "application/json",
    Authorization: `Bearer ${accessToken}`,
  };
}

// Authenticate user and return access token
async function authenticateUser(email, password, { request }) {
  const apiUrl = getApiBaseUrl();

  const response = await request.post(`${apiUrl}/users/login`, {
    headers: {
      "Content-Type": "application/json",
    },
    data: {
      email,
      password,
    },
  });

  expect(response.status()).toBe(200);

  const responseBody = await response.json();
  const token = responseBody.token || responseBody.accessToken;

  expect(token).toBeTruthy();

  return token;
}

// Create a new entity
async function createEntity(userData, accessToken, module, { request }) {
  const apiUrl = getApiBaseUrl();

  const response = await request.post(`${apiUrl}${module}`, {
    headers: getHeaders(accessToken),
    data: userData,
  });

  expect(response.status()).toBe(201);

  const responseBody = await response.json();

  return responseBody._id || responseBody.id || null;
}

// Validate entity status
async function validateEntity(accessToken, module, status, { request }) {
  const apiUrl = getApiBaseUrl();

  const response = await request.get(`${apiUrl}${module}`, {
    headers: getHeaders(accessToken),
  });

  expect(response.status()).toBe(Number(status));
}

// Retrieve a specific entity
async function getEntity(accessToken, module, entityId, { request }) {
  const apiUrl = getApiBaseUrl();

  const response = await request.get(`${apiUrl}${module}/${entityId}`, {
    headers: getHeaders(accessToken),
  });

  return response;
}

// Export all utility functions
export {
  getApiBaseUrl,
  authenticateUser,
  createEntity,
  validateEntity,
  getEntity,
};

import { test, expect } from "@playwright/test";
import { LoginPage } from "../page_object/login.po";
import { ContactPage } from "../page_object/contact.po";
const contactTestData = require("../fixtures/contact.Fixture.json");
const {
  authenticateUser,
  createEntity,
  deleteEntry,
  getEntity,
  validateEntity,
} = require("");

test.beforeEach(async ({ page }) => {
  const loginPage = new LoginPage(page);
  await page.goto("/");
  await loginPage.login(
    contactTestData.validUser.Email,
    contactTestData.validUser.Password,
  );
  await loginPage.verifyValidLogin();
});

test.describe("Contact TestCases", () => {
  test("Add Contact", async ({ page, request }) => {
    const contactPage = new ContactPage(page);
    await contactPage.contactAdd(
      testData.contactDetails.firstName,
      testData.contactDetails.lastName,
      testData.contactDetails.dob,
      testData.contactDetails.email,
      testData.contactDetails.phone,
      testData.contactDetails.address,
      testData.contactDetails.city,
      testData.contactDetails.state,
      testData.contactDetails.postal,
      testData.contactDetails.country,
    );
    await contactPage.viewContact();
    await contactPage.validateContactCreated(
      testData.contactDetails.firstName,
      testData.contactDetails.lastName,
      testData.contactDetails.dob,
      testData.contactDetails.email,
      testData.contactDetails.phone,
      testData.contactDetails.address,
      testData.contactDetails.city,
      testData.contactDetails.state,
      testData.contactDetails.postal,
      testData.contactDetails.country,
    );
    accessToken = await authenticateUser(
      testData.validUser.userName,
      testData.validUser.password,
    );
    const id = await getEntity(accessToken, "/contacts", "200", { request });
    await deleteEntity(accessToken, `/contacts/${id}`, { request });
    await validateEntity(accessToken, `/contacts/${id}`, "404", { request });
  });

  test("Edit Contact", async ({ page, request }) => {
    const Data = {
      firstName: "John",
      lastName: "Doe",
      dob: "1990-01-01",
      email: "john.doe@example.com",
      phone: "1234567890",
      address: "Ason",
      city: "kathmandu",
      state: "Bagmati",
      postal: "12345",
      country: "Nepal",
    };
    const contact = new ContactPage(page);
    const accessToken = await authenticateUser(
      contactTestData.validUser.Email,
      contactTestData.validUser.Password,
    );
    await createEntity(Data, accessToken, "/contacts", { request });
    page.reload();
    await contact.viewContact();
    await contact.editContact(contactTestData.contactDetails.lastName);
    await contact.verifyContactCreated(
      contactTestData.contactDetails.firstName,
      contactTestData.contactDetails.lastName,
      contactTestData.contactDetails.dob,
      contactTestData.contactDetails.email,
      contactTestData.contactDetails.phone,
      contactTestData.contactDetails.address,
      contactTestData.contactDetails.city,
      contactTestData.contactDetails.state,
      contactTestData.contactDetails.postal,
      contactTestData.contactDetails.country,
    );
  });
});
