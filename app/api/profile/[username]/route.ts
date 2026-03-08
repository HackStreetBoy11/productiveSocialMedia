import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ username: string }> }
) {
  try {
    const { username } = await params;  // 👈 await it

    // 1. Get user basic info
    const user = await prisma.user.findUnique({
      where: { username },
      select: {
        id: true,
        username: true,
        bio: true,
        image: true,
        streak: true,
        createdAt: true,
      },
    });

    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    // 2. Get total tasks count
    const totalTasks = await prisma.task.count({
      where: { authorId: user.id },
    });

    // 3. Get total hours logged
    const totalDurationResult = await prisma.task.aggregate({
      where: { authorId: user.id },
      _sum: { duration: true },
    });
    const totalHours = Math.round(
      (totalDurationResult._sum.duration || 0) / 60
    );

    // 4. Get top category
    const categoryBreakdown = await prisma.task.groupBy({
      by: ["category"],
      where: { authorId: user.id },
      _count: { category: true },
      orderBy: { _count: { category: "desc" } },
      take: 1,
    });
    const topCategory = categoryBreakdown[0]?.category || "none";

    // 5. Return everything
    return NextResponse.json({
      username: user.username,
      bio: user.bio,
      image: user.image,
      streak: user.streak,
      joinedAt: user.createdAt,
      stats: {
        totalTasks,
        totalHours,
        topCategory,
      },
    });

  } catch (error) {
    console.error("Profile fetch error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}