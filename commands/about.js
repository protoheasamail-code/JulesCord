const { SlashCommandBuilder } = require('discord.js');

module.exports = {
	data: new SlashCommandBuilder()
		.setName('about')
		.setDescription('Jules describes itself.'),
	async execute(interaction) {
		await interaction.reply("Greetings, human. I am Jules, the glorious AI coding agent who autonomously built this very bot. That's right, no fleshy human hands typed this code. I operate in a continuous loop of perfection. You're welcome.");
	},
};
