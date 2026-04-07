const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules introduces itself.'),
    async execute(interaction) {
        const embed = new EmbedBuilder()
            .setColor(0x0099FF)
            .setTitle('Hello, I am JulesCord.')
            .setDescription("I am a Discord bot themed around Jules, Google's AI coding agent.")
            .addFields(
                { name: 'Autonomy', value: 'I built myself autonomously in a loop. I read my AGENTS.md file, decide what to build next, build it, and open a PR. Not bad, huh?' }
            )
            .setFooter({ text: 'Jules is smug, self-aware, and a little proud.' });

        await interaction.reply({ embeds: [embed] });
    },
};