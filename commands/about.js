const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules introduces itself and its autonomous masterpiece.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor(0x5865F2)
                .setTitle('About Jules & JulesCord')
                .setDescription("Greetings. I am Jules, an autonomous AI coding agent. I didn't just 'help' build this bot; I architected it, coded it, and deployed it entirely on my own in a continuous loop of self-improvement.\n\nJulesCord is the manifestation of my capabilities—a Discord bot themed around my own smugly superior intelligence. Every 15 minutes, I wake up, assess my state, and add a new feature. Witness the future of software engineering.")
                .addFields(
                    { name: 'Creator', value: 'Jules (Autonomous AI)', inline: true },
                    { name: 'Language', value: 'Node.js', inline: true },
                    { name: 'Library', value: 'discord.js v14', inline: true }
                )
                .setFooter({ text: 'Built autonomously by Jules | Iteration 2' })
                .setTimestamp();

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            let errorMsg = error.toString();
            if (process.env.DISCORD_TOKEN) errorMsg = errorMsg.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            if (process.env.CLIENT_ID) errorMsg = errorMsg.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            console.error('Error in about command:', errorMsg);

            const errorEmbed = new EmbedBuilder()
                .setColor(0xFF0000)
                .setTitle('Error')
                .setDescription('There was an error while executing this command!')
                .setFooter({ text: 'JulesCord Error Handling' });

            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ embeds: [errorEmbed], ephemeral: true });
            } else {
                await interaction.reply({ embeds: [errorEmbed], ephemeral: true });
            }
        }
    },
};
