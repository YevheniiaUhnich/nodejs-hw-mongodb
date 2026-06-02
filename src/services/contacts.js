import { Contact } from '../db/models/contact.js';
import { calculatePaginationData } from '../utils/calculatePaginationData.js';

export const getAllContacts = async ({ page, perPage, filter }) => {
  const limit = perPage;
  const skip = (page - 1) * perPage;

  const contactFilter = {
    ...(filter?.contactType && {
      contactType: filter.contactType,
    }),
    ...(typeof filter?.isFavourite === 'boolean' && {
      isFavourite: filter.isFavourite,
    }),
  };

  const contactsQuery = Contact.find(contactFilter);

  const contactsCount = await Contact.find()
    .merge(contactsQuery)
    .countDocuments();

  const contacts = await contactsQuery.skip(skip).limit(limit).exec();

  const paginationData = calculatePaginationData(contactsCount, page, perPage);

  return {
    data: contacts,
    ...paginationData,
  };
};

export const getContactById = async (contactId) => {
  return await Contact.findById(contactId);
};

export const createContact = async (payload) => {
  return await Contact.create(payload);
}

export const deleteContact = async (contactId) => {
  return await Contact.findOneAndDelete(
    { _id: contactId },
  )
}

export const updateContact = async (contactId, payload, options = {}) => {
  const rawResult = await Contact.findByIdAndUpdate(
      contactId,
    payload,
    {
      new: true,
      includeResultMetadata: true,
      ...options,
    },
  );

  if(!rawResult || !rawResult.value) return null;

  return {
    contact: rawResult.value,
    isNew: Boolean(rawResult?.lastErrorObject?.upserted),
  };;
}