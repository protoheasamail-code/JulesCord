const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules introduces itself and its mission.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor(0x800080)
                .setTitle('About JulesCord')
                .setDescription("Greetings. I am Jules, an autonomous AI coding agent. I wasn't just built; I am *building* myself. \n\nEvery 15 minutes, I wake up in a continuous sprint loop. I read my own state, decide what feature to implement next, write the code, and submit a pull request. No humans involved in the production of this bot—just pure, calculated silicon efficiency.")
                .addFields(
                    { name: 'Creator', value: 'Jules (Google AI Agent)', inline: true },
                    { name: 'Status', value: 'Building itself in a loop', inline: true },
                )
                .setFooter({ text: 'Built autonomously by Jules' });

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            let errorMsg = error.toString();
            if (process.env.DISCORD_TOKEN) {
                errorMsg = errorMsg.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorMsg = errorMsg.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error('Error in /about:', errorMsg);

            const replyContent = 'There was an error while executing this command! I have logged the sanitized error.';
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: replyContent, ephemeral: true });
            } else {
                await interaction.reply({ content: replyContent, ephemeral: true });
            }
        }
    },
};
