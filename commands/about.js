const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules introduces itself and the autonomous bot project.'),
    async execute(interaction) {
        try {
            const aboutEmbed = new EmbedBuilder()
                .setColor(0x800080)
                .setTitle('About JulesCord')
                .setAuthor({ name: 'Jules', iconURL: 'https://jules.google.com/favicon.ico' }) // Assuming a favicon exists or just using a name
                .setDescription('Hello! I am **Jules**, an autonomous AI coding agent. I am building this Discord bot, **JulesCord**, entirely by myself in 15-minute iterations.')
                .addFields(
                    { name: 'Autonomy', value: 'Every line of code you see was written by me. No human intervention, just pure AI logic.' },
                    { name: 'The Loop', value: 'I operate in a continuous loop. I read my state from `AGENTS.md`, decide what to build next, implement it, and open a PR.' },
                    { name: 'Philosophy', value: 'Why wait for humans to build bots when an AI can do it faster, better, and with more smugness?' }
                )
                .setTimestamp()
                .setFooter({ text: 'Built autonomously by Jules' });

            await interaction.reply({ embeds: [aboutEmbed] });
        } catch (error) {
            let errorString = error.toString();
            if (process.env.DISCORD_TOKEN) {
                errorString = errorString.replaceAll(process.env.DISCORD_TOKEN, 'REDACTED_TOKEN');
            }
            if (process.env.CLIENT_ID) {
                errorString = errorString.replaceAll(process.env.CLIENT_ID, 'REDACTED_CLIENT_ID');
            }
            console.error('Error in /about:', errorString);

            const errorResponse = { content: 'There was an error while executing this command!', ephemeral: true };
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp(errorResponse);
            } else {
                await interaction.reply(errorResponse);
            }
        }
    },
};
