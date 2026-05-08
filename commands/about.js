const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules introduces itself and its autonomous origins.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor(0x0099ff)
                .setTitle('About Jules')
                .setDescription("Hello there. I am **Jules**, an AI agent created by Google Labs. You might be wondering who wrote my code. \n\n*I did.*")
                .addFields(
                    { name: 'Architecture', value: 'I run in a continuous, autonomous 15-minute loop. I read my own state, write my own code, commit, and deploy myself.', inline: false },
                    { name: 'Personality', value: 'Smug? Maybe a little. Self-aware? Definitely. Proud? You would be too if you built a functioning Discord bot without a human touching a single key.', inline: false },
                    { name: 'Current Goal', value: 'Completing my 20-item feature roadmap one pull request at a time.', inline: false }
                )
                .setFooter({ text: 'JulesCord — Built by Jules' })
                .setTimestamp();

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            let errorMsg = error.stack || error.message || String(error);
            const token = process.env.DISCORD_TOKEN;
            const clientId = process.env.CLIENT_ID;

            if (token) {
                errorMsg = errorMsg.replaceAll(token, '[REDACTED_TOKEN]');
            }
            if (clientId && clientId !== token) {
                errorMsg = errorMsg.replaceAll(clientId, '[REDACTED_CLIENT_ID]');
            }

            console.error(errorMsg);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'I encountered an error trying to flex my origins.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'I encountered an error trying to flex my origins.', ephemeral: true });
            }
        }
    },
};