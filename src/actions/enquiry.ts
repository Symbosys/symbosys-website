"use server";

import { prisma } from "@/config/prisma";
import { auth } from "@/auth";
import { enquirySchema, type EnquirySchema } from "@/validation/enquiry";
import { Prisma } from "../../generated/prisma/client";
import { cacheTag, updateTag } from "next/cache";

/**
 * Create a new enquiry
 */
export const createEnquiry = async (data: EnquirySchema) => {
  if (!enquirySchema.safeParse(data).success) return { success: false, error: "Check your contact details and message." };
  try {
    const enquiry = await prisma.enquiry.create({
      data: {
        name: data.name,
        email: data.email,
        phone: data.phone,
        subject: data.subject,
        message: data.message,
      },
    });

    // Trigger update for the list
    updateTag("all-enquiries");
    updateTag("dashboard-stats");

    return { success: true, data: enquiry };
  } catch {
    return { success: false, error: "Unable to complete this request. Please try again." };
  }
};

async function requireSession() {
  if (!(await auth())?.user) throw new Error("Sign in to manage enquiries.");
}

type Filters = {
  page?: number;
  limit?: number;
  search?: string;
  isRead?: boolean;
  startDate?: string;
  endDate?: string;
};

export async function getAllEnquiries(params: Filters) {
  await requireSession();
  return listEnquiries(params);
}

async function listEnquiries(params: Filters) {
  "use cache";
  cacheTag("all-enquiries");

  const { page = 1, limit = 10, search, isRead, startDate, endDate } = params;

  try {
    const where: Prisma.EnquiryWhereInput = {};

    if (search) {
      where.OR = [
        { name: { contains: search, mode: "insensitive" } },
        { email: { contains: search, mode: "insensitive" } },
        { phone: { contains: search, mode: "insensitive" } },
        { subject: { contains: search, mode: "insensitive" } },
        { utmCampaign: { contains: search, mode: "insensitive" } },
      ];
    }

    if (startDate || endDate) {
      where.createdAt = {};
      if (startDate) where.createdAt.gte = new Date(startDate);
      if (endDate) where.createdAt.lte = new Date(endDate);
    }

    if (isRead !== undefined) {
      where.isRead = isRead;
    }

    const enquiries = await prisma.enquiry.findMany({
      where,
      orderBy: {
        createdAt: "desc",
      },
      select: {
        id: true,
        name: true,
        email: true,
        phone: true,
        kind: true,
        subject: true,
        utmSource: true,
        utmCampaign: true,
        isRead: true,
        createdAt: true,
        updatedAt: true,
      },
      skip: (page - 1) * limit,
      take: limit,
    });

    const total = await prisma.enquiry.count({ where });

    return {
      success: true,
      data: enquiries,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    };
  } catch {
    return { success: false, error: "Unable to complete this request. Please try again." };
  }
};

/**
 * Get a single enquiry by ID
 */
export const getEnquiryById = async (id: number) => {
  await requireSession();
  return enquiryDetails(id);
};

async function enquiryDetails(id: number) {
  "use cache";
  cacheTag(`enquiry-${id}`);

  try {
    const enquiry = await prisma.enquiry.findUnique({
      where: { id },
    });

    if (!enquiry) return { success: false, error: "Enquiry not found" };

    return { success: true, data: enquiry };
  } catch {
    return { success: false, error: "Unable to complete this request. Please try again." };
  }
};

/**
 * Mark an enquiry as read (Mutation)
 */
export const markAsRead = async (id: number) => {
  await requireSession();
  try {
    await prisma.enquiry.update({
      where: { id },
      data: { isRead: true },
    });

    // Revalidate the caches
    updateTag("all-enquiries");
    updateTag("dashboard-stats");
    updateTag(`enquiry-${id}`);

    return { success: true };
  } catch {
    return { success: false, error: "Unable to complete this request. Please try again." };
  }
};

/**
 * Delete an enquiry (Mutation)
 */
export const deleteEnquiry = async (id: number) => {
  await requireSession();
  try {
    const enquiry = await prisma.enquiry.delete({
      where: { id },
    });

    updateTag("all-enquiries");
    updateTag("dashboard-stats");

    return { success: true, data: enquiry };
  } catch {
    return { success: false, error: "Unable to complete this request. Please try again." };
  }
};
