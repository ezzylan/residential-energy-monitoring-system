import { defineAction } from "astro:actions";
import { searchParamsSchema } from "src/types/searchParams";

export const server = {
	search: defineAction({
		accept: "form",
		input: searchParamsSchema.superRefine((input, ctx) => {
			if (input.filter === "Household") {
				if (isNaN(Number(input.search))) {
					ctx.addIssue({
						code: "custom",
						message:
							"Household search input must only contain numbers",
						path: ["search"],
					});
				}

				if (input.search.length !== 5) {
					ctx.addIssue({
						code: "custom",
						message:
							"Household search input must be 5 characters long",
						path: ["search"],
					});
				}

				if (
					Number(input.search) < 10001 ||
					Number(input.search) > 10500
				) {
					ctx.addIssue({
						code: "custom",
						message:
							"Household search input must be between 10001 and 10500",
						path: ["search"],
					});
				}
			}

			if (
				input.filter !== "Household" &&
				!/^[a-zA-Z\s]+$/.test(input.search)
			) {
				ctx.addIssue({
					code: "custom",
					message: `${input.filter} search input must only contain letters`,
					path: ["search"],
				});
			}
		}),
		handler: (input) => {
			return {
				database: input.database,
				search: input.search,
				filter: input.filter,
			};
		},
	}),
};
