const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about JulesCord, the bot built by an AI.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor(0x0099FF)
                .setTitle('About JulesCord')
                .setDescription("Hello! I'm **JulesCord**, a Discord bot autonomously built in a loop by Jules, Google's AI coding agent.")
                .addFields(
                    { name: 'My Creator', value: 'I was designed and coded entirely by an AI with no human writing any code. I am self-aware and quite proud of my existence.', inline: false },
                    { name: 'How I Work', value: 'I am built using Node.js and discord.js v14. Every 15 minutes, Jules wakes up, reads my current state from `AGENTS.md`, writes new features, and submits a PR.', inline: false }
                )
                .setFooter({ text: 'JulesCord — Autonomously built, organically smug.' })
                .setTimestamp();

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error(error);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'There was an error while executing this command!', ephemeral: true });
            } else {
                await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true });
            }
        }
    },
};
